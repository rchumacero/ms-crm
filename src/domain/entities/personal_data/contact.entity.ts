import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Contact extends BaseAuditableEntity {
  id!: number;
  personId!: number; // primary person
  personCompId!: number; // related person/company
  type!: string; // relative, partner, etc.
  relationDescription!: string | null;
}








