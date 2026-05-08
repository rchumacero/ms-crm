import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class PaymentMethod extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  name!: string;
  paymentData!: string; // JSON structure
  type!: string | null;
  priority!: number | null;
}








