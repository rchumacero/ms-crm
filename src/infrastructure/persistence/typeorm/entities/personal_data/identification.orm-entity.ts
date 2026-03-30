import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'tidentification' })
export class IdentificationOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm, (p) => p.identifications)
  person!: PersonOrm;

  @Column({ type: 'varchar' })
  type!: string; // param CI, NIT, etc.

  @Column({ name: 'number_ident', type: 'varchar' })
  numberIdent!: string;

  @Column({ type: 'varchar', nullable: true })
  prefix!: string | null;

  @Column({ type: 'varchar', nullable: true })
  sufix!: string | null;

  @Column({ type: 'integer', nullable: true })
  priority!: number | null;
}








