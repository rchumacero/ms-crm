import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class AttentionCharge extends BaseAuditableEntity {
  id!: number;
  commercialProductId!: number;
  chargeCode!: string;
  chargeAmount!: number;
  spreadPercent?: number | null;
  optional?: boolean | null;
}
