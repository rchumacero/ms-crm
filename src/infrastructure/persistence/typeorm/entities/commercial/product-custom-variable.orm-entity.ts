import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tproduct_custom_variable' })
export class ProductCustomVariableOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'campaign_product_id', type: 'int' })
  campaignProductId!: number;

  @Column({ name: 'name', type: 'varchar' })
  name!: string;

  @Column({ name: 'value', type: 'varchar' })
  value!: string;

  @Column({ name: 'order', type: 'int', nullable: true })
  order?: number | null;

  @Column({ name: 'type', type: 'varchar' })
  type!: string;

  @Column({ name: 'parameter_code', type: 'varchar', nullable: true })
  parameterCode?: string | null;

}
