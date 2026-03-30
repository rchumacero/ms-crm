import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcontract' })
export class ContractOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'campaign_id', type: 'int' })
  campaignId!: number;

  @Column({ name: 'customer_id', type: 'int' })
  customerId!: number;

  @Column({ name: 'digital_content_code', type: 'varchar', nullable: true })
  digitalContentCode?: string | null;

  @Column({ name: 'order', type: 'int', nullable: true })
  order?: number | null;

}
