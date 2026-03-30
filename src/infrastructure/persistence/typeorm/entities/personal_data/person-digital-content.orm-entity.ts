import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'tperson_digital_content' })
export class PersonDigitalContentOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm, (p) => p.digitalContents)
  person!: PersonOrm;

  @Column({ name: 'digital_content_code', type: 'varchar' })
  digitalContentCode!: string;

  @Column({ type: 'integer', nullable: true })
  priority!: number | null;

  @Column({ type: 'varchar' })
  type!: string; // small_logo, logo, big_logo, icon, image
}








