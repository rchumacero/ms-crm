import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class EconomicActivity extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  paramEconomicActCode!: string;
  type!: string | null;
  priority!: number | null;
}








