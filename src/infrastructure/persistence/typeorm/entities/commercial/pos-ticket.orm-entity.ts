import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_pos_ticket" })
export class PosTicketOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "organization_id", type: "uuid" })
  organizationId!: string;

  @Column({ name: "customer_ticket_id", type: "uuid" })
  customerTicketId!: string;

  @Column({ name: "status", type: "varchar" })
  status!: string;

  @Column({ name: "attention_date", type: "timestamp" })
  attentionDate!: Date;
}
