import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class ScheduleCollaborator extends BaseAuditableEntity {
  id!: number;
  organizationProductServiceId!: number;
  collaboratorId!: number;
  status!: string;
}
