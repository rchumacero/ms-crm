import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';
// import { OrganizationProductServiceOrm } from './organization-product-service.orm-entity';

@Entity({ name: 'torganization' })
export class OrganizationOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number; // links to person of type 'company'

  @ManyToOne(() => PersonOrm, (p) => p.organizations)
  person!: PersonOrm;

  @Column({ type: 'varchar' })
  code!: string;

  @Column({ type: 'varchar' })
  name!: string;

  @Column({ type: 'text', nullable: true })
  address!: string | null; // JSON: avenue, street, number, position coordinates

  @Column({ name: 'organization_id', nullable: true })
  organizationId!: number | null; // self-referencing for hierarchical structures

  @ManyToOne(() => OrganizationOrm, (o) => o.children, { nullable: true })
  parent!: OrganizationOrm | null;

  @OneToMany(() => OrganizationOrm, (o) => o.parent)
  children!: OrganizationOrm[];

  @Column({ name: 'max_attention_schedule', type: 'integer', nullable: true })
  maxAttentionSchedule!: number | null;

  @Column({ name: 'ticket_method_code', type: 'varchar', nullable: true })
  ticketMethodCode!: string | null;

  @Column({ name: 'ticket_counter', type: 'integer', nullable: true })
  ticketCounter!: number | null;

  // @OneToMany(() => OrganizationProductServiceOrm, (ops) => ops.organization)
  // organizationProductServices!: any[];
}








