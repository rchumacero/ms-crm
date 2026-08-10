import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class CommercialProduct extends BaseAuditableEntity {
  id!: string;
  campaignId!: string;
  code!: string;
  name!: string;
  description?: string | null;
  priceType!: string;
  totalCost?: number | null;
  channelCode?: string | null;
  scheduleTypeCode?: string | null;
  timeBasedCode?: string | null;
  planScheduleCode?: string | null;
  requireConfirmationCode?: string | null;
  numberProducts?: number;
  warehouseCode?: string | null;
}
