import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Address extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  name!: string;
  description!: string | null;
  latitude!: number | null;
  longitude!: number | null;
  priority!: number;
}
