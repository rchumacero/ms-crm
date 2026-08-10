import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_commercial_product_price" })
export class CommercialProductPriceOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "commercial_product_id", type: "uuid" })
  commercialProductId!: string;

  @Column({ name: "min_quantity", nullable: true, type: "int" })
  minQuantity?: number | null;

  @Column({ name: "max_quantity", nullable: true, type: "int" })
  maxQuantity?: number | null;

  @Column({ name: "spread", nullable: true, type: "decimal" })
  spread?: number | null;

  @Column({ name: "revenue_amount", nullable: true, type: "decimal" })
  revenueAmount?: number | null;
}
