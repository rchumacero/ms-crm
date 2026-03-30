import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Payment extends BaseAuditableEntity {
  id!: number;
  saleId!: number;
  paymentDate!: Date;
  order!: number;
  priceAmount!: number;
  interestAmount!: number;
  status!: string;
}
