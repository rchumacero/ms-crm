import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class SaleAttentionCharge extends BaseAuditableEntity {
  id!: number;
  saleId!: number;
  attentionChargeId!: number;
  chargeAmount!: number;
}
