import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Forward extends BaseAuditableEntity {
  id!: string;
  taskId!: string;
  collaboratorCode!: string | null;
  forwardDate!: Date | null;
  actionCode!: string | null;
}
