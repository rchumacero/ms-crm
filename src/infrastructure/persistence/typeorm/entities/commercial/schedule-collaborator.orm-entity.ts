import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tschedule_collaborator' })
export class ScheduleCollaboratorOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'organization_product_service_id', type: 'uuid' })
  organizationProductServiceId!: string;

  @Column({ name: 'collaborator_id', type: 'uuid' })
  collaboratorId!: string;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

}
