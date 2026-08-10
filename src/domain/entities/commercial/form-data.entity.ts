import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class FormData extends BaseAuditableEntity {
  id!: string;
  taskId!: string;
  key!: string | null;
  value!: string | null;
  metaData!: any | null;
}
