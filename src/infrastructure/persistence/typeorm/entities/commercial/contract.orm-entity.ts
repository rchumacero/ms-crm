import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_contract" })
export class ContractOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "campaign_id", type: "uuid" })
  campaignId!: string;

  @Column({ name: "customer_id", type: "uuid" })
  customerId!: string;

  @Column({ name: "digital_content_code", nullable: true, type: "varchar" })
  digitalContentCode?: string | null;

  @Column({ name: "order", nullable: true, type: "int" })
  order?: number | null;
}
