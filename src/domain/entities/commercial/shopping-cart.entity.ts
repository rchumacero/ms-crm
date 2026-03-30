import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class ShoppingCart extends BaseAuditableEntity {
  id!: number;
  vendorId!: number;
  customerId!: number;
  shoppingDate!: Date;
  status!: string;
}
