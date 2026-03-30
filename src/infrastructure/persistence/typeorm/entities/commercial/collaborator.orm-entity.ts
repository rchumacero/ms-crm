import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcollaborator' })
export class CollaboratorOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'employee_id', type: 'int' })
  employeeId!: number;

  @Column({ name: 'type', type: 'varchar', nullable: true })
  type?: string | null;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'fee_amount', type: 'decimal', nullable: true })
  feeAmount?: number | null;

  @Column({ name: 'currency_code', type: 'varchar', nullable: true })
  currencyCode?: string | null;

  @Column({ name: 'appointment_time', type: 'varchar', nullable: true })
  appointmentTime?: string | null;

  @Column({ name: 'unit_measure_code', type: 'varchar', nullable: true })
  unitMeasureCode?: string | null;

}
