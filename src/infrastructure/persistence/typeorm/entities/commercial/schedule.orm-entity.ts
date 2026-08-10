import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_schedule" })
export class ScheduleOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "organization_id", type: "uuid", nullable: true })
  organizationId!: string;

  @Column({ name: "collaborator_id", nullable: true, type: "uuid" })
  collaboratorId?: string | null;

  @Column({ name: "commercial_product_id", nullable: true, type: "uuid" })
  commercialProductId?: string | null;

  @Column({
    name: "from_date",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  fromDate!: Date;

  @Column({
    name: "to_date",
    type: "timestamp",
    default: () => "CURRENT_TIMESTAMP",
  })
  toDate!: Date;

  @Column({ name: "status", type: "varchar", nullable: true })
  status!: string;

  @Column({ name: "quantity", nullable: true, type: "int" })
  quantity?: number | null;

  @Column({ name: "type", type: "varchar", length: 30, nullable: true })
  type?: string | null;

  @Column({ name: "notes", type: "varchar", length: 2000, nullable: true })
  notes?: string | null;
}
