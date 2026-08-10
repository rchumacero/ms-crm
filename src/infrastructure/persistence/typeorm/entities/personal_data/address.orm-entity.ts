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

@Entity({ name: "tcrm_address" })
export class AddressOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm, (p) => p.addresses)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ length: 100, type: "varchar" })
  name!: string;

  @Column({ nullable: true, length: 2000, type: "varchar" })
  description!: string | null;

  @Column({ nullable: true, type: "decimal", precision: 10, scale: 8 })
  latitude!: number | null;

  @Column({ nullable: true, type: "decimal", precision: 10, scale: 8 })
  longitude!: number | null;

  @Column({ type: "integer" })
  priority!: number;
}
