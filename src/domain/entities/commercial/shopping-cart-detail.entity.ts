import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class ShoppingCartDetail extends BaseAuditableEntity {
  id!: string;
  shoppingCartId!: string;
  commercialProductId!: string;
  scheduleId?: string | null;
  dateShopping!: Date;
  status!: string;
}
