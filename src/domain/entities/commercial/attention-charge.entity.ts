import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class AttentionCharge extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  chargeCode!: string;
  chargeAmount!: number;
  spreadPercent?: number | null;
  optional?: boolean | null;
}
