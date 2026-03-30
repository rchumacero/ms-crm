import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class ProductCustomVariable extends BaseAuditableEntity {
  id!: number;
  campaignProductId!: number;
  name!: string;
  value!: string;
  order?: number | null;
  type!: string;
  parameterCode?: string | null;
}
