import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_promo" })
export class PromoOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "commercial_product_id", type: "uuid" })
  commercialProductId!: string;

  @Column({ name: "code", type: "varchar" })
  code!: string;

  @Column({ name: "from_date", type: "timestamp" })
  fromDate!: Date;

  @Column({ name: "to_date", nullable: true, type: "timestamp" })
  toDate?: Date | null;

  @Column({ name: "status", type: "varchar" })
  status!: string;

  @Column({ name: "discount_amount", nullable: true, type: "decimal" })
  discountAmount?: number | null;

  @Column({ name: "discount_percent", nullable: true, type: "decimal" })
  discountPercent?: number | null;
}
