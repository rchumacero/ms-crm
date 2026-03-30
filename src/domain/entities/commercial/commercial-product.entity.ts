import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class CommercialProduct extends BaseAuditableEntity {
  id!: number;
  campaignId!: number;
  code!: string;
  name!: string;
  description?: string | null;
  priceType!: string;
  totalCost?: number | null;
  attentionGroupCode?: string | null;
  channelCode?: string | null;
}
