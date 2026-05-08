import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class CommunicationChannel extends BaseAuditableEntity {
  id!: string;
  personId!: string;
  type!: string;
  contactData!: string; // JSON structure
  priority!: number | null;
  kind!: string | null;
}







