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

@Entity({ name: "tcrm_work_experience" })
export class WorkExperienceOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm, (p) => p.workExperiences)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ name: "position_code", nullable: true, type: "varchar" })
  positionCode!: string | null;

  @Column({ nullable: true, type: "text" })
  description!: string | null;

  @Column({ name: "from_date", nullable: true, type: "date" })
  fromDate!: Date | null;

  @Column({ name: "to_date", nullable: true, type: "date" })
  toDate!: Date | null;
}
