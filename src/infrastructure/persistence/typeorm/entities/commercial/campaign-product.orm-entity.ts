import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcampaign_product' })
export class CampaignProductOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'product_code', type: 'varchar' })
  productCode!: string;

  @Column({ name: 'cost', type: 'decimal', nullable: true })
  cost?: number | null;

  @Column({ name: 'quantity', type: 'int', nullable: true })
  quantity?: number | null;

  @Column({ name: 'unit_measure_code', type: 'varchar', nullable: true })
  unitMeasureCode?: string | null;

  @Column({ name: 'configuration_code', type: 'varchar', nullable: true })
  configurationCode?: string | null;

}
