import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class PosTicket extends BaseAuditableEntity {
  id!: string;
  organizationId!: string;
  customerTicketId!: string;
  status!: string;
  attentionDate!: Date;
}
