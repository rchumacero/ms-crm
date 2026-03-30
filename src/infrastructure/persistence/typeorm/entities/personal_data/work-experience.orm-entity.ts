import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'twork_experience' })
export class WorkExperienceOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm, (p) => p.workExperiences)
  person!: PersonOrm;

  @Column({ type: 'varchar' })
  name!: string;

  @Column({ name: 'position_code', type: 'varchar', nullable: true })
  positionCode!: string | null;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({ name: 'from_date', type: 'date', nullable: true })
  fromDate!: Date | null;

  @Column({ name: 'to_date', type: 'date', nullable: true })
  toDate!: Date | null;
}








