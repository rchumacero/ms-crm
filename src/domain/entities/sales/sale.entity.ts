import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Sale extends BaseAuditableEntity {
  id!: number;
  personId?: number | null;
  customerId!: number;
  saleDate!: Date;
  customerName?: string | null;
  customerDocumentNumber?: string | null;
  status!: string;
  paymentMethodCode!: string;
}
