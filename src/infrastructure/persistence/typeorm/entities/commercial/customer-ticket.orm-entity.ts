import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_customer_ticket" })
export class CustomerTicketOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "commercial_product_id", type: "uuid" })
  commercialProductId!: string;

  @Column({ name: "customer_id", nullable: true, type: "uuid" })
  customerId?: string | null;

  @Column({ name: "ticket_date", type: "timestamp" })
  ticketDate!: Date;

  @Column({ name: "ticket_number", type: "varchar" })
  ticketNumber!: string;

  @Column({ name: "status", type: "varchar" })
  status!: string;

  @Column({ name: "priority_code", nullable: true, type: "varchar" })
  priorityCode?: string | null;
}
