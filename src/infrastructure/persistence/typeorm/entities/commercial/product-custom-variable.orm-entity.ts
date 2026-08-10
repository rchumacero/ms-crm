import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_product_custom_variable" })
export class ProductCustomVariableOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "campaign_product_id", type: "uuid" })
  campaignProductId!: string;

  @Column({ name: "name", type: "varchar" })
  name!: string;

  @Column({ name: "value", type: "varchar" })
  value!: string;

  @Column({ name: "order", nullable: true, type: "int" })
  order?: number | null;

  @Column({ name: "type", type: "varchar" })
  type!: string;

  @Column({ name: "parameter_code", nullable: true, type: "varchar" })
  parameterCode?: string | null;
}
