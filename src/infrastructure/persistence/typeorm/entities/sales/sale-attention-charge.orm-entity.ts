import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tsale_attention_charge' })
export class SaleAttentionChargeOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'sale_id', type: 'int' })
  saleId!: number;

  @Column({ name: 'attention_charge_id', type: 'int' })
  attentionChargeId!: number;

  @Column({ name: 'charge_amount', type: 'decimal' })
  chargeAmount!: number;

}
