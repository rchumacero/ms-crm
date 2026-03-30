import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tpromo' })
export class PromoOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'code', type: 'varchar' })
  code!: string;

  @Column({ name: 'from_date', type: 'timestamp' })
  fromDate!: Date;

  @Column({ name: 'to_date', type: 'timestamp', nullable: true })
  toDate?: Date | null;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'discount_amount', type: 'decimal', nullable: true })
  discountAmount?: number | null;

  @Column({ name: 'discount_percent', type: 'decimal', nullable: true })
  discountPercent?: number | null;

}
