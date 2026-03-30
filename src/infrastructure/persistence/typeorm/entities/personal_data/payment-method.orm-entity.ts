import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'tpayment_method' })
export class PaymentMethodOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm, (p) => p.paymentMethods)
  person!: PersonOrm;

  @Column({ type: 'varchar' })
  name!: string;

  @Column({ name: 'payment_data', type: 'text' })
  paymentData!: string; // JSON structure

  @Column({ type: 'varchar', nullable: true })
  type!: string | null;

  @Column({ type: 'integer', nullable: true })
  priority!: number | null;
}








