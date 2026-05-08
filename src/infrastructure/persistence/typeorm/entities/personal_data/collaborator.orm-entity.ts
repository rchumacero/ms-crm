import { Column, Entity, Generated, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
// import { OrganizationProductServiceOrm } from './organization-product-service.orm-entity';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'tcollaborator' })
export class CollaboratorOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'organization_product_service_id', type: 'uuid' })
  organizationProductServiceId!: string;

  // @ManyToOne(() => OrganizationProductServiceOrm, (ops) => ops.collaborators)
  // organizationProductService!: any;

  @Column({ name: 'person_id', type: 'uuid' })
  personId!: string; // the member

  @ManyToOne(() => PersonOrm)
  @JoinColumn({ name: 'person_id' })
  person!: PersonOrm;

  @Column({ nullable: true, type: 'varchar' })
  type!: string | null;

  @Column({ nullable: true, type: 'varchar' })
  status!: string | null;
}
