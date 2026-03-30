import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tschedule_collaborator' })
export class ScheduleCollaboratorOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'organization_product_service_id', type: 'int' })
  organizationProductServiceId!: number;

  @Column({ name: 'collaborator_id', type: 'int' })
  collaboratorId!: number;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

}
