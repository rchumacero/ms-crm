import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Contract extends BaseAuditableEntity {
  id!: number;
  campaignId!: number;
  customerId!: number;
  digitalContentCode?: string | null;
  order?: number | null;
}
