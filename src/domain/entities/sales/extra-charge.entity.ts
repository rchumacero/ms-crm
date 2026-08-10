import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class ExtraCharge extends BaseAuditableEntity {
  id!: string;
  saleId!: string;
  description!: string;
  chargeAmount!: number;
  expenseIncomeCode!: string;
}
