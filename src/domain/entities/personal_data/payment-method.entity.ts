import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class PaymentMethod extends BaseAuditableEntity {
  id!: number;
  personId!: number;
  name!: string;
  paymentData!: string; // JSON structure
  type!: string | null;
  priority!: number | null;
}








