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

@Entity({ name: "tcrm_contact" })
export class ContactOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string; // primary person

  @ManyToOne(() => PersonOrm, (p) => p.contacts)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ name: "person_comp_id", type: "uuid" })
  personCompId!: string; // related person/company

  @ManyToOne(() => PersonOrm)
  @JoinColumn({ name: "person_comp_id" })
  personComp!: PersonOrm;

  @Column({ type: "varchar" })
  type!: string; // relative, partner, etc.

  @Column({ name: "relation_description", nullable: true, type: "varchar" })
  relationDescription!: string | null;
}
