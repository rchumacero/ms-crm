import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Schedule extends BaseAuditableEntity {
  id!: number;
  commercialProductId!: number;
  organizationId!: number;
  collaboratorId?: number | null;
  dayCode!: string;
  fromTime!: string;
  toTime!: string;
  status!: string;
  quantity?: number | null;
  unitMeasureCode?: string | null;
}
