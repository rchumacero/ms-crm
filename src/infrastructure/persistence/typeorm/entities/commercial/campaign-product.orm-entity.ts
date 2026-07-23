import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcampaign_product' })
export class CampaignProductOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'commercial_product_id', type: 'uuid' })
  commercialProductId!: string;

  @Column({ name: 'product_code', type: 'varchar' })
  productCode!: string;

  @Column({ name: 'cost', nullable: true, type: 'decimal' })
  cost?: number | null;

  @Column({ name: 'quantity', nullable: true, type: 'int' })
  quantity?: number | null;

  @Column({ name: 'unit_measure_code', nullable: true, type: 'varchar' })
  unitMeasureCode?: string | null;

  @Column({ name: 'configuration_code', nullable: true, type: 'varchar' })
  configurationCode?: string | null;

  @Column({ name: 'plan_schedule_code', nullable: true, type: 'varchar' })
  planScheduleCode?: string | null;

  @Column({ name: 'warehouse_code', nullable: true, type: 'varchar' })
  warehouseCode?: string | null;

  @Column({ name: 'item_code', nullable: true, type: 'varchar', length: 50 })
  itemCode?: string | null;
}
