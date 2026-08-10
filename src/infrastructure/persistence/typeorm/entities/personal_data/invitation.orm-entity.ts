import {
  Column,
  Entity,
  Generated,
  ManyToOne,
  PrimaryColumn,
  JoinColumn,
} from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";
import { PersonOrm } from "./person.orm-entity";

@Entity({ name: "tcrm_invitation" })
export class InvitationOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ nullable: true, type: "varchar" })
  url!: string | null;

  @Column({ name: "from_date", nullable: true, type: "timestamp" })
  fromDate!: Date | null;

  @Column({ name: "to_date", nullable: true, type: "timestamp" })
  toDate!: Date | null;

  @Column({ name: "subject_notify", nullable: true, type: "varchar" })
  subjectNotify!: string | null;

  @Column({ name: "body_notify", nullable: true, type: "text" })
  bodyNotify!: string | null;

  @Column({ nullable: true, type: "varchar" })
  to!: string | null;

  @Column({ name: "profiles", nullable: true, type: "simple-array" })
  profiles!: string[] | null;
}
