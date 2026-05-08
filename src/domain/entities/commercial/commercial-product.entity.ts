import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class CommercialProduct extends BaseAuditableEntity {
  id!: string;
  campaignId!: string;
  code!: string;
  name!: string;
  description?: string | null;
  priceType!: string;
  totalCost?: number | null;
  attentionGroupCode?: string | null;
  channelCode?: string | null;
}
