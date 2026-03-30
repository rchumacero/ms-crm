import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class PosTicket extends BaseAuditableEntity {
  id!: number;
  organizationId!: number;
  customerTicketId!: number;
  status!: string;
  attentionDate!: Date;
}
