import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class TaskDigitalContent extends BaseAuditableEntity {
  id!: string;
  taskId!: string;
  digitalContentCode!: string | null;
  priority!: number | null;
  type!: string | null;
}
