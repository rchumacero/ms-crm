import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_sale" })
export class SaleOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "vendor_id", type: "uuid" })
  vendorId!: string;

  @Column({ name: "customer_id", type: "uuid" })
  customerId!: string;

  @Column({ name: "sale_date", type: "date" })
  saleDate!: Date;

  @Column({ name: "customer_name", type: "varchar", length: 100 })
  customerName!: string;

  @Column({ name: "customer_document_number", type: "varchar", length: 50 })
  customerDocumentNumber!: string;

  @Column({ name: "status", type: "varchar", length: 30 })
  status!: string;

  @Column({ name: "payment_method_code", type: "varchar", length: 30 })
  paymentMethodCode!: string;

  @Column({ name: "currency_code", type: "varchar", length: 30 })
  currencyCode!: string;

  @Column({ name: "type_payment", nullable: true, type: "varchar", length: 30 })
  typePayment?: string | null;
}
