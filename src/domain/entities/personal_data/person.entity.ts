import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Person extends BaseAuditableEntity {
  id!: string;
  code!: string | null;
  name1!: string | null;
  name2!: string | null;
  name3!: string | null;
  surname1!: string | null;
  surname2!: string | null;
  surname3!: string | null;
  birthdate!: Date | null;
  gender!: string | null;
  type!: 'person' | 'company';
  cityOrigin!: string | null;
  vendorId?: string | null;
}








