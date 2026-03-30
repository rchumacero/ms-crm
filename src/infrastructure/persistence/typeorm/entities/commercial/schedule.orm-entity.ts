import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tschedule' })
export class ScheduleOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'organization_id', type: 'int' })
  organizationId!: number;

  @Column({ name: 'collaborator_id', type: 'int', nullable: true })
  collaboratorId?: number | null;

  @Column({ name: 'day_code', type: 'varchar' })
  dayCode!: string;

  @Column({ name: 'from_time', type: 'varchar' })
  fromTime!: string;

  @Column({ name: 'to_time', type: 'varchar' })
  toTime!: string;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'quantity', type: 'int', nullable: true })
  quantity?: number | null;

  @Column({ name: 'unit_measure_code', type: 'varchar', nullable: true })
  unitMeasureCode?: string | null;

}
