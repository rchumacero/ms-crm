export interface StateMachineState {
  code: string;
  label: string;
}

export interface StateMachineConfig {
  entity: string;
  initialStates: string[];
  finalStates: string[];
  allowAnnul: boolean;
  annulState: string;
  states: StateMachineState[];
  transitions: Record<string, string[]>;
}

export type StateAction = 'forward' | 'back' | 'jump' | 'annul';

export interface TransitionRequest {
  entity: string;
  id: string;
  action: StateAction;
  targetState?: string;
}
