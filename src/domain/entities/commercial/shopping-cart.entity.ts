import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class ShoppingCart extends BaseAuditableEntity {
  id!: string;
  vendorId!: string;
  customerId!: string;
  shoppingDate!: Date;
  status!: string;
}
