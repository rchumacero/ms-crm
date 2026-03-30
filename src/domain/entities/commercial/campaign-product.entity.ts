import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class CampaignProduct extends BaseAuditableEntity {
  id!: number;
  commercialProductId!: number;
  productCode!: string;
  cost?: number | null;
  quantity?: number | null;
  unitMeasureCode?: string | null;
  configurationCode?: string | null;
}
