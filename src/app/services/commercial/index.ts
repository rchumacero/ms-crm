import { CrudService } from "../crud.service";
import {
  CampaignRepository,
  CommercialProductRepository,
  ContractRepository,
  CustomerTicketRepository,
  PosTicketRepository,
  CollaboratorRepository,
  PromoRepository,
  CampaignProductRepository,
  ProductCustomVariableRepository,
  CommercialProductPriceRepository,
  AttentionChargeRepository,
  ScheduleRepository,
  PictureRepository,
  ShoppingCartRepository,
  ShoppingCartDetailRepository,
  AttentionRepository,
  TaskRepository,
  ExpenseRepository,
  FormDataRepository,
  ForwardRepository,
  TaskDigitalContentRepository,
} from "../../../domain/repositories/commercial";
import { Attention } from "../../../domain/entities/commercial/attention.entity";
import { Task } from "../../../domain/entities/commercial/task.entity";
import { Expense } from "../../../domain/entities/commercial/expense.entity";
import { FormData } from "../../../domain/entities/commercial/form-data.entity";
import { Forward } from "../../../domain/entities/commercial/forward.entity";
import { TaskDigitalContent } from "../../../domain/entities/commercial/task-digital-content.entity";

export class CampaignService extends CrudService<any> {
  constructor(repository: CampaignRepository) {
    super(repository);
  }

  findByVendorId(vendorId: string) {
    return (this.repository as CampaignRepository).findByVendorId(vendorId);
  }

  findGeneral(vendorId: string) {
    return (this.repository as CampaignRepository).findGeneral(vendorId);
  }

  findCustom(vendorId: string) {
    return (this.repository as CampaignRepository).findCustom(vendorId);
  }

  async findAvailableCategories(vendorId: string, date?: Date) {
    const categoryCodes = await (
      this.repository as CampaignRepository
    ).findAvailableCategories(vendorId, date);
    if (!categoryCodes || categoryCodes.length === 0) {
      return [];
    }

    const parameterUrl =
      process.env.MS_PARAMETER_URL || "http://localhost:3101";
    const batchUrl = `${parameterUrl}/api/value/transpose/filter/batch`;
    const categoryMap = new Map<string, string>();

    try {
      const response = await fetch(batchUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify([{ fullCode: "CRM/GEN/CAT" }]),
      });

      if (response.ok) {
        const resJson = await response.json();
        let parametersData: any[] = [];
        if (Array.isArray(resJson)) {
          const catParam = resJson.find(
            (p: any) => p.fullCode === "CRM/GEN/CAT",
          );
          if (catParam && catParam.data) {
            parametersData = catParam.data;
          }
        } else if (resJson && typeof resJson === "object") {
          parametersData = resJson["CRM/GEN/CAT"] || [];
        }

        if (Array.isArray(parametersData)) {
          parametersData.forEach((item: any) => {
            if (item && item.code) {
              categoryMap.set(
                item.code,
                item.name || item.description || item.code,
              );
            }
          });
        }
      } else {
        console.error(
          `Error calling ms-parameters batch endpoint: ${response.status}`,
        );
      }
    } catch (error) {
      console.error(
        "Failed to fetch category descriptions from ms-parameters:",
        error,
      );
    }

    return categoryCodes.map((code) => ({
      code,
      description: categoryMap.get(code) || code,
    }));
  }

  async findAllAvailableCategories(date?: Date) {
    const categoryCodes = await (
      this.repository as CampaignRepository
    ).findAllAvailableCategories(date);
    if (!categoryCodes || categoryCodes.length === 0) {
      return [];
    }

    const parameterUrl =
      process.env.MS_PARAMETER_URL || "http://localhost:3101";
    const batchUrl = `${parameterUrl}/api/value/transpose/filter/batch`;
    const categoryMap = new Map<string, string>();

    try {
      const response = await fetch(batchUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify([{ fullCode: "CRM/GEN/CAT" }]),
      });

      if (response.ok) {
        const resJson = await response.json();
        let parametersData: any[] = [];
        if (Array.isArray(resJson)) {
          const catParam = resJson.find(
            (p: any) => p.fullCode === "CRM/GEN/CAT",
          );
          if (catParam && catParam.data) {
            parametersData = catParam.data;
          }
        } else if (resJson && typeof resJson === "object") {
          parametersData = resJson["CRM/GEN/CAT"] || [];
        }

        if (Array.isArray(parametersData)) {
          parametersData.forEach((item: any) => {
            if (item && item.code) {
              categoryMap.set(
                item.code,
                item.name || item.description || item.code,
              );
            }
          });
        }
      } else {
        console.error(
          `Error calling ms-parameters batch endpoint: ${response.status}`,
        );
      }
    } catch (error) {
      console.error(
        "Failed to fetch category descriptions from ms-parameters:",
        error,
      );
    }

    return categoryCodes.map((code) => ({
      code,
      description: categoryMap.get(code) || code,
    }));
  }
}
export class CommercialProductService extends CrudService<any> {
  constructor(repository: CommercialProductRepository) {
    super(repository);
  }

  findByCampaignId(campaignId: string) {
    return (this.repository as CommercialProductRepository).findByCampaignId(
      campaignId,
    );
  }

  findByCategoryCode(categoryCode: string, vendorId: string, date?: Date) {
    return (this.repository as CommercialProductRepository).findByCategoryCode(
      categoryCode,
      vendorId,
      date,
    );
  }

  findLaunchedProducts(categoryCode?: string) {
    return (this.repository as CommercialProductRepository).findLaunchedProducts(categoryCode);
  }
}
export class ContractService extends CrudService<any> {
  constructor(repository: ContractRepository) {
    super(repository);
  }
}
export class CustomerTicketService extends CrudService<any> {
  constructor(repository: CustomerTicketRepository) {
    super(repository);
  }
}
export class PosTicketService extends CrudService<any> {
  constructor(repository: PosTicketRepository) {
    super(repository);
  }
}
export class CollaboratorService extends CrudService<any> {
  constructor(repository: CollaboratorRepository) {
    super(repository);
  }

  findByCommercialProductId(commercialProductId: string) {
    return (
      this.repository as CollaboratorRepository
    ).findByCommercialProductId(commercialProductId);
  }
}
export class PromoService extends CrudService<any> {
  constructor(repository: PromoRepository) {
    super(repository);
  }
}
export class CampaignProductService extends CrudService<any> {
  constructor(repository: CampaignProductRepository) {
    super(repository);
  }

  findByCommercialProductId(commercialProductId: string) {
    return (
      this.repository as CampaignProductRepository
    ).findByCommercialProductId(commercialProductId);
  }
}
export class ProductCustomVariableService extends CrudService<any> {
  constructor(repository: ProductCustomVariableRepository) {
    super(repository);
  }
}
export class CommercialProductPriceService extends CrudService<any> {
  constructor(repository: CommercialProductPriceRepository) {
    super(repository);
  }
}
export class AttentionChargeService extends CrudService<any> {
  constructor(repository: AttentionChargeRepository) {
    super(repository);
  }
}
export class ScheduleService extends CrudService<any> {
  constructor(
    repository: ScheduleRepository,
    private readonly commercialProductRepository: CommercialProductRepository,
  ) {
    super(repository);
  }

  override async create(payload: any, userId?: string) {
    if (payload.commercialProductId) {
      try {
        const commercialProduct =
          await this.commercialProductRepository.findById(
            payload.commercialProductId,
          );
        if (commercialProduct) {
          const businessRulesUrl =
            process.env.MS_BUSINESS_RULES_URL || "http://164.68.96.88:3108";
          const evaluateUrl = `${businessRulesUrl}/api/business-rules/evaluate/SCHEDULE_CREATE`;

          const planInput = (
            commercialProduct.planScheduleCode || "no"
          ).toLowerCase();
          const timeBasedInput = (
            commercialProduct.timeBasedCode || "no"
          ).toLowerCase();

          const response = await fetch(evaluateUrl, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              inputs: {
                plan: planInput,
                time_based: timeBasedInput,
              },
            }),
          });

          if (response.ok) {
            const data: any = await response.json();
            const statusResult =
              data?.outputs?.status ||
              data?.outputs?.result ||
              (typeof data?.outputs === "string" ? data.outputs : null);
            if (statusResult) {
              payload.status = statusResult.toLowerCase();
            }
          } else {
            console.error(
              `Error calling MS-BUSINESS_RULES evaluation: ${response.status}`,
            );
          }
        }
      } catch (error) {
        console.error("Failed to evaluate status from business rules:", error);
      }
    }

    const untilDate = payload.until ? new Date(payload.until) : null;
    const initialPayload = { ...payload };
    delete initialPayload.until;

    const initialRecord = await this.repository.create(initialPayload, userId);
    const createdRecords = [initialRecord];

    if (untilDate) {
      const from = new Date(payload.fromDate);
      const to = new Date(payload.toDate);

      const currentFrom = new Date(from);
      const currentTo = new Date(to);

      while (true) {
        currentFrom.setDate(currentFrom.getDate() + 7);
        currentTo.setDate(currentTo.getDate() + 7);

        if (currentFrom > untilDate) {
          break;
        }

        const repeatedPayload = {
          ...initialPayload,
          fromDate: new Date(currentFrom),
          toDate: new Date(currentTo),
        };
        delete repeatedPayload.id;

        const repeatedRecord = await this.repository.create(
          repeatedPayload,
          userId,
        );
        createdRecords.push(repeatedRecord);
      }
    }

    return createdRecords.length === 1 ? createdRecords[0] : createdRecords;
  }

  findByCollaboratorId(collaboratorId: string) {
    return (this.repository as ScheduleRepository).findByCollaboratorId(
      collaboratorId,
    );
  }

  findByCommercialProductId(commercialProductId: string) {
    return (this.repository as ScheduleRepository).findByCommercialProductId(
      commercialProductId,
    );
  }
}
export class PictureService extends CrudService<any> {
  constructor(repository: PictureRepository) {
    super(repository);
  }
}
export class ShoppingCartService extends CrudService<any> {
  constructor(repository: ShoppingCartRepository) {
    super(repository);
  }
}
export class ShoppingCartDetailService extends CrudService<any> {
  constructor(repository: ShoppingCartDetailRepository) {
    super(repository);
  }
}
export class AttentionService extends CrudService<Attention> {
  constructor(private readonly attentionRepository: AttentionRepository) {
    super(attentionRepository);
  }

  findByScheduleId(scheduleId: string) {
    return this.attentionRepository.findByScheduleId(scheduleId);
  }
}

export class TaskService extends CrudService<Task> {
  constructor(private readonly taskRepository: TaskRepository) {
    super(taskRepository);
  }

  findByAttentionId(attentionId: string) {
    return this.taskRepository.findByAttentionId(attentionId);
  }

  findByParentTaskId(parentTaskId: string) {
    return this.taskRepository.findByParentTaskId(parentTaskId);
  }
}

export class ExpenseService extends CrudService<Expense> {
  constructor(private readonly expenseRepository: ExpenseRepository) {
    super(expenseRepository);
  }

  findByCaseId(caseId: string) {
    return this.expenseRepository.findByCaseId(caseId);
  }
}

export class FormDataService extends CrudService<FormData> {
  constructor(private readonly formDataRepository: FormDataRepository) {
    super(formDataRepository);
  }

  findByTaskId(taskId: string) {
    return this.formDataRepository.findByTaskId(taskId);
  }
}

export class ForwardService extends CrudService<Forward> {
  constructor(private readonly forwardRepository: ForwardRepository) {
    super(forwardRepository);
  }

  findByTaskId(taskId: string) {
    return this.forwardRepository.findByTaskId(taskId);
  }
}

export class TaskDigitalContentService extends CrudService<TaskDigitalContent> {
  constructor(
    private readonly taskDigitalContentRepository: TaskDigitalContentRepository,
  ) {
    super(taskDigitalContentRepository);
  }

  findByTaskId(taskId: string) {
    return this.taskDigitalContentRepository.findByTaskId(taskId);
  }
}
