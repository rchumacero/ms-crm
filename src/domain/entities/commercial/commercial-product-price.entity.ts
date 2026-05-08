import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class CommercialProductPrice extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  minQuantity?: number | null;
  maxQuantity?: number | null;
  spread?: number | null;
  revenueAmount?: number | null;
}
