import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Campaign extends BaseAuditableEntity {
  id!: string;
  vendorId!: string;
  code!: string;
  categoryCode?: string | null;
  name!: string;
  fromDate!: Date;
  toDate?: Date | null;
  currencyCode?: string | null;
  defaultSpreadPercent?: number | null;
  status!: string;
  priority?: number | null;
  personId?: string | null;
  personName?: string | null;
}
