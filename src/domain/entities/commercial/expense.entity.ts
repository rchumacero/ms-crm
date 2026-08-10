import { BaseAuditableEntity } from "../../../shared/entities/base-auditable.entity";

export class Expense extends BaseAuditableEntity {
  id!: string;
  caseId!: string;
  expenseCode!: string | null;
  description!: string | null;
  amount!: number | null;
  currencyCode!: string | null;
}
