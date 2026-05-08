import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcampaign' })
export class CampaignOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'vendor_id', type: 'uuid' })
  vendorId!: string;

  @Column({ name: 'code', type: 'varchar' })
  code!: string;

  @Column({ name: 'name', type: 'varchar' })
  name!: string;

  @Column({ name: 'from_date', type: 'timestamp' })
  fromDate!: Date;

  @Column({ name: 'to_date', nullable: true, type: 'timestamp' })
  toDate?: Date | null;

  @Column({ name: 'currency_code', nullable: true, type: 'varchar' })
  currencyCode?: string | null;

  @Column({ name: 'default_spread_percent', nullable: true, type: 'decimal' })
  defaultSpreadPercent?: number | null;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

   @Column({ name: 'priority', nullable: true, type: 'int' })
  priority?: number | null;

  @Column({ name: 'person_id', nullable: true, type: 'uuid' })
  personId?: string | null;

}
