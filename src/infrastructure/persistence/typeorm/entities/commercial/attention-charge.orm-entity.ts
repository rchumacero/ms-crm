import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';

@Entity({ name: 'tattention_charge' })
export class AttentionChargeOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'commercial_product_id', type: 'int' })
  commercialProductId!: number;

  @Column({ name: 'charge_code', type: 'varchar' })
  chargeCode!: string;

  @Column({ name: 'charge_amount', type: 'decimal' })
  chargeAmount!: number;

  @Column({ name: 'spread_percent', type: 'decimal', nullable: true })
  spreadPercent?: number | null;

  @Column({ name: 'optional', type: 'boolean', nullable: true })
  optional?: boolean | null;

}
