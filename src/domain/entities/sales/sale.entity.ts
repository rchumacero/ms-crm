import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Sale extends BaseAuditableEntity {
  id!: string;
  personId?: string | null;
  customerId!: string;
  saleDate!: Date;
  customerName?: string | null;
  customerDocumentNumber?: string | null;
  status!: string;
  paymentMethodCode!: string;
}
