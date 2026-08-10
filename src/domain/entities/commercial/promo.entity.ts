import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Promo extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  code!: string;
  fromDate!: Date;
  toDate?: Date | null;
  status!: string;
  discountAmount?: number | null;
  discountPercent?: number | null;
}
