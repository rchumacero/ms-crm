import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class CommunicationChannel extends BaseAuditableEntity {
  id!: number;
  personId!: number;
  type!: string;
  contactData!: string; // JSON structure
  priority!: number | null;
  kind!: string | null;
}







