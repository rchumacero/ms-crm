import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Member extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  memberId!: string;
  type!: string; //customer, provider, employee
}