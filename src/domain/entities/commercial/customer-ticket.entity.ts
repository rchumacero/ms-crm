import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class CustomerTicket extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  customerId?: string | null;
  ticketDate!: Date;
  ticketNumber!: string;
  status!: string;
  priorityCode?: string | null;
}
