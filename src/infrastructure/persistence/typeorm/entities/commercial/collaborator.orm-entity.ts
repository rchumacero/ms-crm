import { Column, Entity, Generated, PrimaryColumn } from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";

@Entity({ name: "tcrm_collaborator" })
export class CollaboratorOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "commercial_product_id", type: "uuid", nullable: true })
  commercialProductId!: string;

  @Column({ name: "employee_id", type: "uuid", nullable: true })
  employeeId!: string;

  @Column({ name: "status", type: "varchar", nullable: true })
  status!: string;

  @Column({ name: "fee_amount", nullable: true, type: "decimal" })
  feeAmount?: number | null;

  @Column({ name: "currency_code", nullable: true, type: "varchar" })
  currencyCode?: string | null;

  @Column({ name: "appointment_time", nullable: true, type: "varchar" })
  appointmentTime?: string | null;

  @Column({ name: "unit_measure_code", nullable: true, type: "varchar" })
  unitMeasureCode?: string | null;
}
