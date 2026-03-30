import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class SaleDetail extends BaseAuditableEntity {
  id!: number;
  saleId!: number;
  shoppingCartDetailId!: number;
  description?: string | null;
  quantity!: number;
  unitMeasureCode!: string;
  costAmount!: number;
  revenueAmount!: number;
  discountAmount!: number;
  priceAmount!: number;
  status!: string;
}
