import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_payment" })
export class PaymentOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "sale_id", type: "uuid" })
  saleId!: string;

  @Column({ name: "payment_date", type: "date" })
  paymentDate!: Date;

  @Column({ name: "order", type: "int" })
  order!: number;

  @Column({ name: "price_amount", type: "decimal" })
  priceAmount!: number;

  @Column({ name: "interest_amount", type: "decimal" })
  interestAmount!: number;

  @Column({ name: "status", type: "varchar", length: 30 })
  status!: string;
}
