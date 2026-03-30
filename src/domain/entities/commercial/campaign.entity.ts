import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Campaign extends BaseAuditableEntity {
  id!: number;
  vendorId!: number;
  code!: string;
  name!: string;
  fromDate!: Date;
  toDate?: Date | null;
  currencyCode?: string | null;
  defaultSpreadPercent?: number | null;
  status!: string;
  priority?: number | null;
  personId?: number | null;
}
