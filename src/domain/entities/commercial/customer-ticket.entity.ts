import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class CustomerTicket extends BaseAuditableEntity {
  id!: number;
  commercialProductId!: number;
  customerId?: number | null;
  ticketDate!: Date;
  ticketNumber!: string;
  status!: string;
  priorityCode?: string | null;
}
