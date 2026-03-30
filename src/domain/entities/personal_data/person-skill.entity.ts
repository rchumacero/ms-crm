import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class PersonSkill extends BaseAuditableEntity {
  id!: number;
  personId!: number;
  skillCode!: string;
}








