import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tsale' })
export class SaleOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id', type: 'int', nullable: true })
  personId?: number | null;

  @Column({ name: 'customer_id', type: 'int' })
  customerId!: number;

  @Column({ name: 'sale_date', type: 'timestamp' })
  saleDate!: Date;

  @Column({ name: 'customer_name', type: 'varchar', nullable: true })
  customerName?: string | null;

  @Column({ name: 'customer_document_number', type: 'varchar', nullable: true })
  customerDocumentNumber?: string | null;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'payment_method_code', type: 'varchar' })
  paymentMethodCode!: string;

}
