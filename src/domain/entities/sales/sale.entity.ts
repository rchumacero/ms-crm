import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Sale extends BaseAuditableEntity {
  id!: string;
  vendorId!: string;
  customerId!: string;
  saleDate!: Date;
  customerName!: string;
  customerDocumentNumber!: string;
  status!: string;
  paymentMethodCode!: string;
  currencyCode!: string;
  typePayment?: string | null;
}
