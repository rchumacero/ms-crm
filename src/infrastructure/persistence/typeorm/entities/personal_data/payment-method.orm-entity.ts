import {
  Column,
  Entity,
  Generated,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";
import { PersonOrm } from "./person.orm-entity";

@Entity({ name: "tcrm_payment_method" })
export class PaymentMethodOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm, (p) => p.paymentMethods)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ name: "payment_data", type: "text" })
  paymentData!: string; // JSON structure

  @Column({ nullable: true, type: "varchar" })
  type!: string | null;

  @Column({ nullable: true, type: "int" })
  priority!: number | null;
}
