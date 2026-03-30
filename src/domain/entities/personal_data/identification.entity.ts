import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Identification extends BaseAuditableEntity {
  id!: number;
  personId!: number;
  type!: string; // param CI, NIT, etc.
  numberIdent!: string;
  prefix!: string | null;
  sufix!: string | null;
  priority!: number | null;
}








