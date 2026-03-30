import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class PersonField extends BaseAuditableEntity {
  id!: number;
  personId!: number;
  fieldCode!: string;
  group!: string;
  order!: number;
  configuration!: string;
}








