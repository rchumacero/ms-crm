import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_extra_charge" })
export class ExtraChargeOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "sale_id", type: "uuid" })
  saleId!: string;

  @Column({ name: "description", type: "varchar", length: 100 })
  description!: string;

  @Column({ name: "charge_amount", type: "decimal" })
  chargeAmount!: number;

  @Column({ name: "expense_income_code", type: "varchar", length: 30 })
  expenseIncomeCode!: string;
}
