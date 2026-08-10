import {
  Column,
  Entity,
  Generated,
  PrimaryColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";
import { AttentionOrm } from "./attention.orm-entity";

@Entity({ name: "tcrm_expense" })
export class ExpenseOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "case_id", type: "uuid" })
  caseId!: string;

  @ManyToOne(() => AttentionOrm)
  @JoinColumn({ name: "case_id" })
  attention!: AttentionOrm;

  @Column({ name: "expense_code", nullable: true, type: "varchar" })
  expenseCode!: string | null;

  @Column({ nullable: true, type: "text" })
  description!: string | null;

  @Column({ nullable: true, type: "decimal", precision: 10, scale: 2 })
  amount!: number | null;

  @Column({ name: "currency_code", nullable: true, type: "varchar" })
  currencyCode!: string | null;
}
