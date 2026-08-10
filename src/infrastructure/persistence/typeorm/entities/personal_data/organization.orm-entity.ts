import {
  Column,
  Entity,
  Generated,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from "typeorm";
import { BaseAuditColumns } from "../base-audit.columns";
import { PersonOrm } from "./person.orm-entity";
// import { OrganizationProductServiceOrm } from './organization-product-service.orm-entity';

@Entity({ name: "tcrm_organization" })
export class OrganizationOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: "uuid" })
  @Generated("uuid")
  id!: string;

  @Column({ name: "person_id", type: "uuid" })
  personId!: string; // links to person of type 'company'

  @ManyToOne(() => PersonOrm, (p) => p.organizations)
  @JoinColumn({ name: "person_id" })
  person!: PersonOrm;

  @Column({ type: "varchar" })
  code!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ nullable: true, type: "text" })
  address!: string | null; // JSON: avenue, street, number, position coordinates

  @Column({ name: "organization_id", nullable: true, type: "uuid" })
  organizationId!: string | null; // self-referencing for hierarchical structures

  @ManyToOne(() => OrganizationOrm, (o) => o.children, { nullable: true })
  parent!: OrganizationOrm | null;

  @OneToMany(() => OrganizationOrm, (o) => o.parent)
  children!: OrganizationOrm[];

  @Column({ name: "max_attention_schedule", nullable: true, type: "int" })
  maxAttentionSchedule!: number | null;

  @Column({ name: "ticket_method_code", nullable: true, type: "varchar" })
  ticketMethodCode!: string | null;

  @Column({ name: "ticket_counter", nullable: true, type: "int" })
  ticketCounter!: number | null;

  @Column({ nullable: true, type: "varchar" })
  type!: string | null;

  @Column({ nullable: true, type: "decimal", precision: 10, scale: 8 })
  latitude!: number | null;

  @Column({ nullable: true, type: "decimal", precision: 10, scale: 8 })
  longitude!: number | null;

  // @OneToMany(() => OrganizationProductServiceOrm, (ops) => ops.organization)
  // organizationProductServices!: any[];
}
