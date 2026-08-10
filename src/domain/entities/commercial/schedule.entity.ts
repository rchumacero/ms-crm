import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Schedule extends BaseAuditableEntity {
  id!: string;
  organizationId!: string;
  collaboratorId?: string | null;
  commercialProductId?: string | null;
  fromDate!: Date;
  toDate!: Date;
  status!: string;
  quantity?: number | null;
  type?: string | null;
  notes?: string | null;
}
