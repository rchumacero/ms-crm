import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class PersonField extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  fieldCode!: string;
  group!: string;
  order!: number;
  configuration!: string;
}








