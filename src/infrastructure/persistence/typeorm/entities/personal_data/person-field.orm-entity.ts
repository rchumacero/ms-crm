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

@Entity({ name: "tcrm_person_field" })
export class PersonFieldOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ name: "field_code", type: "varchar" })
  fieldCode!: string;

  @Column({ name: "field_group", type: "varchar" })
  group!: string;

  @Column({ name: "field_order", type: "int" })
  order!: number;

  @Column({ type: "text" })
  configuration!: string;
}
