import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
// import { OrganizationProductServiceOrm } from './organization-product-service.orm-entity';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'tcollaborator' })
export class CollaboratorOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'organization_product_service_id' })
  organizationProductServiceId!: number;

  // @ManyToOne(() => OrganizationProductServiceOrm, (ops) => ops.collaborators)
  // organizationProductService!: any;

  @Column({ name: 'person_id' })
  personId!: number; // the member

  @ManyToOne(() => PersonOrm)
  person!: PersonOrm;

  @Column({ type: 'varchar', nullable: true })
  type!: string | null;

  @Column({ type: 'varchar', nullable: true })
  status!: string | null;
}
