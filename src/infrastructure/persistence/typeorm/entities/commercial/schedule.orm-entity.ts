import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcommercial_schedule' })
export class ScheduleOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'commercial_product_id', type: 'uuid' })
  commercialProductId!: string;

  @Column({ name: 'organization_id', type: 'uuid' })
  organizationId!: string;

  @Column({ name: 'collaborator_id', nullable: true, type: 'uuid' })
  collaboratorId?: string | null;

  @Column({ name: 'day_code', type: 'varchar' })
  dayCode!: string;

  @Column({ name: 'from_time', type: 'varchar' })
  fromTime!: string;

  @Column({ name: 'to_time', type: 'varchar' })
  toTime!: string;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'quantity', nullable: true, type: 'int' })
  quantity?: number | null;

  @Column({ name: 'unit_measure_code', nullable: true, type: 'varchar' })
  unitMeasureCode?: string | null;

}
