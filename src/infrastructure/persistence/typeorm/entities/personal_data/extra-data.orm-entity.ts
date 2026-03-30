import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'textra_data' })
export class ExtraDataOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm)
  person!: PersonOrm;

  @Column({ name: 'person_field_id' })
  personFieldId!: number;

  @Column({ type: 'varchar' })
  value!: string;
}
