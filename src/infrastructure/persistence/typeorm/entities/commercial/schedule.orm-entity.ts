import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tschedule' })
export class ScheduleOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'organization_id', type: 'uuid', nullable: true })
  organizationId!: string;

  @Column({ name: 'collaborator_id', nullable: true, type: 'uuid' })
  collaboratorId?: string | null;

  @Column({ name: 'commercial_product_id', nullable: true, type: 'uuid' })
  commercialProductId?: string | null;

  @Column({ name: 'from_date', type: 'timestamp' })
  fromDate!: Date;

  @Column({ name: 'to_date', type: 'timestamp' })
  toDate!: Date;

  @Column({ name: 'status', type: 'varchar', nullable: true })
  status!: string;

  @Column({ name: 'quantity', nullable: true, type: 'int' })
  quantity?: number | null;

}
