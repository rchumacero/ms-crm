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

@Entity({ name: "tcrm_economic_activity" })
export class EconomicActivityOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm, (p) => p.economicActivities)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ name: "param_economic_act_cod", type: "varchar" })
  paramEconomicActCode!: string;

  @Column({ nullable: true, type: "varchar" })
  type!: string | null;

  @Column({ nullable: true, type: "int" })
  priority!: number | null;
}
