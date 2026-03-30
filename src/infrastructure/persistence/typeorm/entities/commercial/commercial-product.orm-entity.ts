import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcommercial_product' })
export class CommercialProductOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'campaign_id', type: 'int' })
  campaignId!: number;

  @Column({ name: 'code', type: 'varchar' })
  code!: string;

  @Column({ name: 'name', type: 'varchar' })
  name!: string;

  @Column({ name: 'description', type: 'varchar', nullable: true })
  description?: string | null;

  @Column({ name: 'price_type', type: 'varchar' })
  priceType!: string;

  @Column({ name: 'total_cost', type: 'decimal', nullable: true })
  totalCost?: number | null;

  @Column({ name: 'attention_group_code', type: 'varchar', nullable: true })
  attentionGroupCode?: string | null;

  @Column({ name: 'channel_code', type: 'varchar', nullable: true })
  channelCode?: string | null;

}
