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

@Entity({ name: "tcrm_person_digital_content" })
export class PersonDigitalContentOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm, (p) => p.digitalContents)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ name: "digital_content_code", type: "varchar" })
  digitalContentCode!: string;

  @Column({ nullable: true, type: "int" })
  priority!: number | null;

  @Column({ type: "varchar" })
  type!: string; // small_logo, logo, big_logo, icon, image
}
