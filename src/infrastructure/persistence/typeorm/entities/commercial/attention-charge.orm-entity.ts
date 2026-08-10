import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_attention_charge" })
export class AttentionChargeOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "commercial_product_id", type: "uuid" })
  commercialProductId!: string;

  @Column({ name: "charge_code", type: "varchar" })
  chargeCode!: string;

  @Column({ name: "charge_amount", type: "decimal" })
  chargeAmount!: number;

  @Column({ name: "spread_percent", nullable: true, type: "decimal" })
  spreadPercent?: number | null;

  @Column({ name: "optional", nullable: true, type: "boolean" })
  optional?: boolean | null;
}
