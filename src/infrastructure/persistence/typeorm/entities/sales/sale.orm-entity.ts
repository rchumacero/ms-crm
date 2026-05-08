import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tsale' })
export class SaleOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'person_id', nullable: true, type: 'uuid' })
  personId?: string | null;

  @Column({ name: 'customer_id', type: 'uuid' })
  customerId!: string;

  @Column({ name: 'sale_date', type: 'timestamp' })
  saleDate!: Date;

  @Column({ name: 'customer_name', nullable: true, type: 'varchar' })
  customerName?: string | null;

  @Column({ name: 'customer_document_number', nullable: true, type: 'varchar' })
  customerDocumentNumber?: string | null;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'payment_method_code', type: 'varchar' })
  paymentMethodCode!: string;

}
