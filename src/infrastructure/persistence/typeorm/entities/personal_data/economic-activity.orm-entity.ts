import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'teconomic_activity' })
export class EconomicActivityOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm, (p) => p.economicActivities)
  person!: PersonOrm;

  @Column({ name: 'param_economic_act_cod', type: 'varchar' })
  paramEconomicActCode!: string;

  @Column({ type: 'varchar', nullable: true })
  type!: string | null;

  @Column({ type: 'integer', nullable: true })
  priority!: number | null;
}








