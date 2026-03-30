import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class ShoppingCartDetail extends BaseAuditableEntity {
  id!: number;
  shoppingCartId!: number;
  commercialProductId!: number;
  scheduleId?: number | null;
  dateShopping!: Date;
  status!: string;
}
