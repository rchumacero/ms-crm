import { BaseAuditableEntity } from '../../../shared/entities/base-auditable.entity';

export class Collaborator extends BaseAuditableEntity {
  id!: number;
  commercialProductId!: number;
  employeeId!: number;
  type?: string | null;
  status!: string;
  feeAmount?: number | null;
  currencyCode?: string | null;
  appointmentTime?: string | null;
  unitMeasureCode?: string | null;
}
