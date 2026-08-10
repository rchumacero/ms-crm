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

@Entity({ name: "tcrm_vendor_profile" })
export class VendorProfileOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string;

  @ManyToOne(() => PersonOrm)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ nullable: true, type: "varchar" })
  logo!: string | null;

  @Column({ nullable: true, type: "text" })
  description!: string | null;

  @Column({ nullable: true, type: "varchar" })
  timezone!: string | null;

  @Column({ nullable: true, type: "varchar" })
  language!: string | null;

  @Column({ nullable: true, type: "varchar" })
  theme!: string | null;

  @Column({ name: "primary_colour", nullable: true, type: "varchar" })
  primaryColour!: string | null;

  @Column({ name: "secondary_colour", nullable: true, type: "varchar" })
  secondaryColour!: string | null;

  @Column({ name: "tertiary_colour", nullable: true, type: "varchar" })
  tertiaryColour!: string | null;

  @Column({ nullable: true, type: "varchar" })
  url!: string | null;
}
