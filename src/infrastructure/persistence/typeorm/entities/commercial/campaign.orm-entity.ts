import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcampaign' })
export class CampaignOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'vendor_id', type: 'int' })
  vendorId!: number;

  @Column({ name: 'code', type: 'varchar' })
  code!: string;

  @Column({ name: 'name', type: 'varchar' })
  name!: string;

  @Column({ name: 'from_date', type: 'timestamp' })
  fromDate!: Date;

  @Column({ name: 'to_date', type: 'timestamp', nullable: true })
  toDate?: Date | null;

  @Column({ name: 'currency_code', type: 'varchar', nullable: true })
  currencyCode?: string | null;

  @Column({ name: 'default_spread_percent', type: 'decimal', nullable: true })
  defaultSpreadPercent?: number | null;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'priority', type: 'int', nullable: true })
  priority?: number | null;

  @Column({ name: 'person_id', type: 'int', nullable: true })
  personId?: number | null;

}
