import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class ExtraData extends BaseAuditableEntity {
  id!: number;
  personFieldId!: number;
  value!: string;
}