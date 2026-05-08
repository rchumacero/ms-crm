import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcommercial_product' })
export class CommercialProductOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'campaign_id', type: 'uuid' })
  campaignId!: string;

  @Column({ name: 'code', type: 'varchar' })
  code!: string;

  @Column({ name: 'name', type: 'varchar' })
  name!: string;

  @Column({ name: 'description', nullable: true, type: 'varchar' })
  description?: string | null;

  @Column({ name: 'price_type', type: 'varchar' })
  priceType!: string;

  @Column({ name: 'total_cost', nullable: true, type: 'decimal' })
  totalCost?: number | null;

  @Column({ name: 'attention_group_code', nullable: true, type: 'varchar' })
  attentionGroupCode?: string | null;

  @Column({ name: 'channel_code', nullable: true, type: 'varchar' })
  channelCode?: string | null;

}
