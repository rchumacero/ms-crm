import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_commercial_product" })
export class CommercialProductOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "campaign_id", type: "uuid" })
  campaignId!: string;

  @Column({ name: "code", type: "varchar" })
  code!: string;

  @Column({ name: "name", type: "varchar" })
  name!: string;

  @Column({ name: "description", nullable: true, type: "varchar" })
  description?: string | null;

  @Column({ name: "price_type", type: "varchar" })
  priceType!: string;

  @Column({ name: "total_cost", nullable: true, type: "decimal" })
  totalCost?: number | null;

  @Column({ name: "channel_code", nullable: true, type: "varchar" })
  channelCode?: string | null;

  @Column({ name: "schedule_type_code", nullable: true, type: "varchar" })
  scheduleTypeCode?: string | null;

  @Column({
    name: "time_based_code",
    nullable: true,
    type: "varchar",
    length: 30,
  })
  timeBasedCode?: string | null;

  @Column({ name: "plan_schedule_code", nullable: true, type: "varchar" })
  planScheduleCode?: string | null;

  @Column({
    name: "require_confirmation_code",
    nullable: true,
    type: "varchar",
    length: 30,
  })
  requireConfirmationCode?: string | null;

  @Column({ name: "warehouse_code", nullable: true, type: "varchar" })
  warehouseCode?: string | null;
}
