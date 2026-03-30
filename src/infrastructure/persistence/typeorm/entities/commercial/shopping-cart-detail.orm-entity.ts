import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tshopping_cart_detail' })
export class ShoppingCartDetailOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'shopping_cart_id', type: 'int' })
  shoppingCartId!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'schedule_id', type: 'int', nullable: true })
  scheduleId?: number | null;

  @Column({ name: 'date_shopping', type: 'timestamp' })
  dateShopping!: Date;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

}
