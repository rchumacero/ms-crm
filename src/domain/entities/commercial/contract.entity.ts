import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Contract extends BaseAuditableEntity {
  id!: string;
  campaignId!: string;
  customerId!: string;
  digitalContentCode?: string | null;
  order?: number | null;
}
