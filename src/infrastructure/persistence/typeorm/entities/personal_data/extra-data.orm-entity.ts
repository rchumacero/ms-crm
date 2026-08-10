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

@Entity({ name: "tcrm_extra_data" })
export class ExtraDataOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ name: "person_field_id", type: "uuid" })
  personFieldId!: string;

  @Column({ type: "varchar" })
  value!: string;
}
