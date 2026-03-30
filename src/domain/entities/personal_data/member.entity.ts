import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Member extends BaseAuditableEntity {
  id!: number;
  personId!: number;
  memberId!: number;
  type!: string; //customer, provider, employee
}