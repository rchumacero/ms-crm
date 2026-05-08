import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Collaborator extends BaseAuditableEntity {
  id!: string;
  commercialProductId!: string;
  employeeId!: string;
  type?: string | null;
  status!: string;
  feeAmount?: number | null;
  currencyCode?: string | null;
  appointmentTime?: string | null;
  unitMeasureCode?: string | null;
}
