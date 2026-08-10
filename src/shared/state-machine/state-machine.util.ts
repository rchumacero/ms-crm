import { StateAction, StateMachineConfig } from "./state-machine.interfaces";

export class StateMachine {
  constructor(private readonly config: StateMachineConfig) {}

  getNextState(
    currentState: string,
    action: StateAction,
    targetState?: string,
  ): string {
    if (this.isFinalState(currentState) && action !== "annul") {
      throw new Error(`Cannot transition from final state: ${currentState}`);
    }

    switch (action) {
      case "forward":
        return this.calculateForward(currentState);
      case "back":
        return this.calculateBack(currentState);
      case "jump":
        return this.calculateJump(currentState, targetState);
      case "annul":
        return this.calculateAnnul(currentState);
      default:
        throw new Error(`Unknown action: ${action}`);
    }
  }

  private calculateForward(current: string): string {
    // If specific transitions are defined, use the first one as default "forward"
    if (
      this.config.transitions[current] &&
      this.config.transitions[current].length > 0
    ) {
      // Filter out ANNULLED from default forward if possible
      const nextStates = this.config.transitions[current].filter(
        (s) => s !== this.config.annulState,
      );
      if (nextStates.length > 0) return nextStates[0];
    }

    // Fallback to linear sequence in 'states' array
    const currentIndex = this.config.states.findIndex(
      (s) => s.code === current,
    );
    if (currentIndex === -1 || currentIndex === this.config.states.length - 1) {
      throw new Error(`No forward state possible from ${current}`);
    }
    return this.config.states[currentIndex + 1].code;
  }

  private calculateBack(current: string): string {
    const currentIndex = this.config.states.findIndex(
      (s) => s.code === current,
    );
    if (currentIndex <= 0) {
      throw new Error(`No back state possible from ${current}`);
    }
    return this.config.states[currentIndex - 1].code;
  }

  private calculateJump(current: string, target?: string): string {
    if (!target) throw new Error("Target state is required for jump action");

    const targetExists = this.config.states.some((s) => s.code === target);
    if (!targetExists)
      throw new Error(
        `Target state ${target} does not exist for entity ${this.config.entity}`,
      );

    // Check if transition is explicitly allowed
    const allowedTransitions = this.config.transitions[current] || [];
    if (
      !allowedTransitions.includes(target) &&
      !this.isLinearNext(current, target)
    ) {
      throw new Error(`Transition from ${current} to ${target} is not allowed`);
    }

    return target;
  }

  private calculateAnnul(current: string): string {
    if (!this.config.allowAnnul) {
      throw new Error(
        `Annulling is not allowed for entity ${this.config.entity}`,
      );
    }
    return this.config.annulState;
  }

  private isFinalState(state: string): boolean {
    return this.config.finalStates.includes(state);
  }

  private isLinearNext(current: string, target: string): boolean {
    const currentIndex = this.config.states.findIndex(
      (s) => s.code === current,
    );
    const targetIndex = this.config.states.findIndex((s) => s.code === target);
    return targetIndex === currentIndex + 1;
  }
}
