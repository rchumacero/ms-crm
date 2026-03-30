import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Picture extends BaseAuditableEntity {
  id!: number;
  commercialProductId!: number;
  digitalContentCode!: string;
  order?: number | null;
}
