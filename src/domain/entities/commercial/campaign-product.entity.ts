import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class CampaignProduct extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  productCode!: string;
  cost?: number | null;
  quantity?: number | null;
  unitMeasureCode?: string | null;
  configurationCode?: string | null;
  planScheduleCode?: string | null;
  warehouseCode?: string | null;
  itemCode?: string | null;
}
