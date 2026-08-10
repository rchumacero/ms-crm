import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Attention extends BaseAuditableEntity {
  id!: string;
  scheduleId!: string | null;
  processCode!: string | null;
  attentionDate!: Date | null;
}
