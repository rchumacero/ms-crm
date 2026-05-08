import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Identification extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  type!: string; // param CI, NIT, etc.
  numberIdent!: string;
  prefix!: string | null;
  sufix!: string | null;
  priority!: number | null;
}








