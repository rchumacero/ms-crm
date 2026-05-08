import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class WorkExperience extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  name!: string;
  positionCode!: string | null;
  description!: string | null;
  fromDate!: Date | null;
  toDate!: Date | null;
}








