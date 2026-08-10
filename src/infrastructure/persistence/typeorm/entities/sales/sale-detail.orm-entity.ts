import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_sale_detail" })
export class SaleDetailOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "sale_id", type: "uuid" })
  saleId!: string;

  @Column({ name: "shopping_cart_detail_id", nullable: true, type: "uuid" })
  shoppingCartDetailId?: string | null;

  @Column({ name: "expense_income_code", type: "varchar", length: 30 })
  expenseIncomeCode!: string;

  @Column({ name: "notes", type: "varchar", length: 100 })
  notes!: string;

  @Column({ name: "quantity", type: "decimal" })
  quantity!: number;

  @Column({ name: "unit_measure_code", type: "varchar", length: 30 })
  unitMeasureCode!: string;

  @Column({ name: "cost_amount", type: "decimal" })
  costAmount!: number;

  @Column({ name: "revenue_amount", type: "decimal" })
  revenueAmount!: number;

  @Column({ name: "discount_amount", type: "decimal" })
  discountAmount!: number;

  @Column({ name: "price_amount", type: "decimal" })
  priceAmount!: number;

  @Column({ name: "status", type: "varchar", length: 30 })
  status!: string;
}
