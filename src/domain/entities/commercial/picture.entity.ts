import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Picture extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  digitalContentCode!: string;
  order?: number | null;
}
