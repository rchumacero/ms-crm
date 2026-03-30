import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class PersonDigitalContent extends BaseAuditableEntity {
  id!: number;
  personId!: number;
  digitalContentCode!: string;
  priority!: number | null;
  type!: string; // small_logo, logo, big_logo, icon, image
}








