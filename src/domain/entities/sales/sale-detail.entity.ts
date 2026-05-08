import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class SaleDetail extends BaseAuditableEntity {
  id!: string;
  saleId!: string;
  shoppingCartDetailId!: string;
  description?: string | null;
  quantity!: number;
  unitMeasureCode!: string;
  costAmount!: number;
  revenueAmount!: number;
  discountAmount!: number;
  priceAmount!: number;
  status!: string;
}
