import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Task extends BaseAuditableEntity {
  id!: string;
  attentionId!: string;
  taskId!: string | null;
  taskCode!: string | null;
  taskDate!: Date | null;
  collaboratorCode!: string | null;
  receivedOrder!: string | null;
  sendOrder!: string | null;
  notes!: string | null;
}
