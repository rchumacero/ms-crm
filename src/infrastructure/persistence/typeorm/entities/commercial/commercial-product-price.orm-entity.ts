import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcommercial_product_price' })
export class CommercialProductPriceOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'min_quantity', type: 'int', nullable: true })
  minQuantity?: number | null;

  @Column({ name: 'max_quantity', type: 'int', nullable: true })
  maxQuantity?: number | null;

  @Column({ name: 'spread', type: 'decimal', nullable: true })
  spread?: number | null;

  @Column({ name: 'revenue_amount', type: 'decimal', nullable: true })
  revenueAmount?: number | null;

}
