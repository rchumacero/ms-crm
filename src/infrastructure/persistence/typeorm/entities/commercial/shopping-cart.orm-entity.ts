import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tshopping_cart' })
export class ShoppingCartOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'vendor_id', type: 'int' })
  vendorId!: number;

  @Column({ name: 'customer_id', type: 'int' })
  customerId!: number;

  @Column({ name: 'shopping_date', type: 'timestamp' })
  shoppingDate!: Date;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

}
