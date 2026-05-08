import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class SaleAttentionCharge extends BaseAuditableEntity {
  id!: string;
  saleId!: string;
  attentionChargeId!: string;
  chargeAmount!: number;
}
