import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class ScheduleCollaborator extends BaseAuditableEntity {
  id!: string;
  organizationProductServiceId!: string;
  collaboratorId!: string;
  status!: string;
}
