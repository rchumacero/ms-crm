import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tsale_detail' })
export class SaleDetailOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'sale_id', type: 'int' })
  saleId!: number;

  @Column({ name: 'shopping_cart_detail_id', type: 'int' })
  shoppingCartDetailId!: number;

  @Column({ name: 'description', type: 'varchar', nullable: true })
  description?: string | null;

  @Column({ name: 'quantity', type: 'int' })
  quantity!: number;

  @Column({ name: 'unit_measure_code', type: 'varchar' })
  unitMeasureCode!: string;

  @Column({ name: 'cost_amount', type: 'decimal' })
  costAmount!: number;

  @Column({ name: 'revenue_amount', type: 'decimal' })
  revenueAmount!: number;

  @Column({ name: 'discount_amount', type: 'decimal' })
  discountAmount!: number;

  @Column({ name: 'price_amount', type: 'decimal' })
  priceAmount!: number;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

}
