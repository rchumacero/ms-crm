import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Contact extends BaseAuditableEntity {
  id!: string;
  personId!: string; // primary person
  personCompId!: string; // related person/company
  type!: string; // relative, partner, etc.
  relationDescription!: string | null;
}








