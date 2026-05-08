import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Schedule extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  organizationId!: string;
  collaboratorId?: string | null;
  dayCode!: string;
  fromTime!: string;
  toTime!: string;
  status!: string;
  quantity?: number | null;
  unitMeasureCode?: string | null;
}
