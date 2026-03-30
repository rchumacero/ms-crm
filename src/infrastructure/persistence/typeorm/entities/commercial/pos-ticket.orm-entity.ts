import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tpos_ticket' })
export class PosTicketOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'organization_id', type: 'int' })
  organizationId!: number;

  @Column({ name: 'customer_ticket_id', type: 'int' })
  customerTicketId!: number;

  @Column({ name: 'status', type: 'varchar' })
  status!: string;

  @Column({ name: 'attention_date', type: 'timestamp' })
  attentionDate!: Date;

}
