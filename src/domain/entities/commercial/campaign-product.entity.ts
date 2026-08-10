import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class CampaignProduct extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  cost?: number | null;
  quantity?: number | null;
  unitMeasureCode?: string | null;
  planScheduleCode?: string | null;
  warehouseCode?: string | null;
  itemCode?: string | null;
}
