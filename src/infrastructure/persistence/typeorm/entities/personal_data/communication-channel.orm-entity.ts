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

@Entity({ name: "tcrm_communication_channel" })
export class CommunicationChannelOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm, (p) => p.communicationChannels)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ type: "varchar" })
  type!: string;

  @Column({ name: "contact_data", type: "text" })
  contactData!: string; // JSON structure

  @Column({ nullable: true, type: "int" })
  priority!: number | null;

  @Column({ nullable: true, type: "varchar" })
  kind!: string | null;
}
