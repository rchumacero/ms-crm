import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class EconomicActivity extends BaseAuditableEntity {
  id!: number;
  personId!: number;
  paramEconomicActCode!: string;
  type!: string | null;
  priority!: number | null;
}








