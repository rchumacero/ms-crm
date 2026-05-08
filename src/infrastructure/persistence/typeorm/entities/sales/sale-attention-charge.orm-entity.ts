import { Column, Entity, Generated, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tsale_attention_charge' })
export class SaleAttentionChargeOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'sale_id', type: 'uuid' })
  saleId!: string;

  @Column({ name: 'attention_charge_id', type: 'uuid' })
  attentionChargeId!: string;

  @Column({ name: 'charge_amount', type: 'decimal' })
  chargeAmount!: number;

}
