import { Injectable, Inject, OnModuleInit } from "@nestjs/common";
import { ModuleRef } from "@nestjs/core";
import { readFileSync, readdirSync, existsSync } from "fs";
import { join } from "path";
import { StateMachine } from "../../../shared/state-machine/state-machine.util";
import {
  StateMachineConfig,
  TransitionRequest,
} from "../../../shared/state-machine/state-machine.interfaces";

@Injectable()
export class StateTransitionService implements OnModuleInit {
  private readonly configs = new Map<string, StateMachineConfig>();
  private readonly repositoryTokens = new Map<string, string>();

  constructor(private readonly moduleRef: ModuleRef) {}

  onModuleInit() {
    this.loadConfigs();
    this.registerRepositories();
  }

  private loadConfigs() {
    let configPath = join(__dirname, "../../../shared/state-machine/configs");
    if (!existsSync(configPath)) {
      configPath = join(process.cwd(), "src/shared/state-machine/configs");
    }
    if (!existsSync(configPath)) {
      configPath = join(process.cwd(), "BACKEND/kp-ms-crm/src/shared/state-machine/configs");
    }
    const files = readdirSync(configPath).filter((f) => f.endsWith(".json"));

    for (const file of files) {
      const content = readFileSync(join(configPath, file), "utf8");
      const config: StateMachineConfig = JSON.parse(content);
      this.configs.set(config.entity, config);
      console.log(`[StateMachine] Loaded config for: ${config.entity}`);
    }
  }

  private registerRepositories() {
    // This mapping connects the entity name in JSON to the injection token in NestJS
    // In a more advanced version, this could be part of the JSON or a decorator
    this.repositoryTokens.set("schedule", "SCHEDULE_REPOSITORY");
    this.repositoryTokens.set(
      "commercial-product",
      "COMMERCIALPRODUCT_REPOSITORY",
    );
    this.repositoryTokens.set("task", "TASK_REPOSITORY");
  }

  async transition(request: TransitionRequest, userId?: string) {
    const config = this.configs.get(request.entity);
    if (!config)
      throw new Error(
        `No state machine configuration found for entity: ${request.entity}`,
      );

    const token = this.repositoryTokens.get(request.entity);
    if (!token)
      throw new Error(
        `No repository token registered for entity: ${request.entity}`,
      );

    // Resolve repository dynamically
    // Note: In this project, repositories are inside a 'REPOSITORIES' object
    const allRepos: any = this.moduleRef.get("REPOSITORIES", { strict: false });

    // Find the specific repository by convention or mapping
    // Our mapping above uses tokens, but let's see how they are named in 'REPOSITORIES'
    const repoKey = this.getRepoKeyFromToken(token);
    const repository = allRepos[repoKey];

    if (!repository)
      throw new Error(
        `Repository ${repoKey} not found in REPOSITORIES provider`,
      );

    // 1. Find record
    const record = await repository.findById(request.id);
    if (!record)
      throw new Error(`${request.entity} with ID ${request.id} not found`);

    let nextState: string | null = null;

    if (request.entity === "schedule" && request.action === "forward") {
      const commProdRepo = allRepos.commercialProductRepository;
      if (commProdRepo && record.commercialProductId) {
        try {
          const commercialProduct = await commProdRepo.findById(
            record.commercialProductId,
          );
          if (commercialProduct) {
            const businessRulesUrl =
              process.env.MS_BUSINESS_RULES_URL || "http://164.68.96.88:3108";
            const evaluateUrl = `${businessRulesUrl}/api/business-rules/evaluate/SCHEDULE_NEXT`;

            const reqConfirmation = (
              commercialProduct.requireConfirmationCode || "no"
            ).toLowerCase();
            const currentStatusInput = (record.status || "").toLowerCase();

            const response = await fetch(evaluateUrl, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                inputs: {
                  require_confirmation: reqConfirmation,
                  current_status: currentStatusInput,
                },
              }),
            });

            if (response.ok) {
              const data: any = await response.json();
              if (data && data.matched && data.outputs) {
                const statusResult =
                  data.outputs.status ||
                  data.outputs.result ||
                  (typeof data.outputs === "string" ? data.outputs : null);
                if (statusResult) {
                  nextState = statusResult.toLowerCase();
                }
              }
            }
          }
        } catch (error) {
          console.error(
            "Error during business rules SCHEDULE_NEXT evaluation:",
            error,
          );
        }
      }
    }

    if (!nextState) {
      // 2. Calculate next state
      const sm = new StateMachine(config);
      const currentState = record.status || config.initialStates[0];
      nextState = sm.getNextState(
        currentState,
        request.action,
        request.targetState,
      );
    }

    // 3. Update record
    return await repository.update(request.id, { status: nextState }, userId);
  }

  private getRepoKeyFromToken(token: string): string {
    // Converts 'SCHEDULE_REPOSITORY' to 'scheduleRepository'
    const parts = token.split("_");
    const entityPart = parts[0].toLowerCase();

    // Special cases
    if (entityPart === "commercialproduct")
      return "commercialProductRepository";

    return `${entityPart}Repository`;
  }
}
