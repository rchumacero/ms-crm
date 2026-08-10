import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class ExtraData extends BaseAuditableEntity {
  id!: string;
  personFieldId!: string;
  value!: string;
}
