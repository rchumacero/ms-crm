import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class PersonSkill extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  skillCode!: string;
}








