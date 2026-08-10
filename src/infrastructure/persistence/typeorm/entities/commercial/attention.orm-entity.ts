import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_attention" })
export class AttentionOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "schedule_id", nullable: true, type: "uuid" })
  scheduleId!: string | null;

  @Column({ name: "process_code", nullable: true, type: "varchar" })
  processCode!: string | null;

  @Column({ name: "attention_date", nullable: true, type: "timestamp" })
  attentionDate!: Date | null;
}
