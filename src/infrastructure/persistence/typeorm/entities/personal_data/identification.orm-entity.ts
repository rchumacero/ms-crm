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

@Entity({ name: "tcrm_identification" })
export class IdentificationOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm, (p) => p.identifications)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ type: "varchar" })
  type!: string; // param CI, NIT, etc.

  @Column({ name: "number_ident", type: "varchar" })
  numberIdent!: string;

  @Column({ nullable: true, type: "varchar" })
  prefix!: string | null;

  @Column({ nullable: true, type: "varchar" })
  sufix!: string | null;

  @Column({ nullable: true, type: "int" })
  priority!: number | null;
}
