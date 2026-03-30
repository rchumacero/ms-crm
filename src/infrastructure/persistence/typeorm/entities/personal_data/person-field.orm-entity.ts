import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'tperson_field' })
export class PersonFieldOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm)
  person!: PersonOrm;

  @Column({ name: 'field_code', type: 'varchar' })
  fieldCode!: string;

  @Column({ name: 'field_group', type: 'varchar' })
  group!: string;

  @Column({ name: 'field_order', type: 'int' })
  order!: number;

  @Column({ type: 'text' })
  configuration!: string;
}
