import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tcustomer_ticket' })
export class CustomerTicketOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'customer_id', type: 'int', nullable: true })
  customerId?: number | null;

  @Column({ name: 'ticket_date', type: 'timestamp' })
  ticketDate!: Date;

  @Column({ name: 'ticket_number', type: 'varchar' })
  ticketNumber!: string;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'priority_code', type: 'varchar', nullable: true })
  priorityCode?: string | null;

}
