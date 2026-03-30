import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'tcontact' })
export class ContactOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number; // primary person

  @ManyToOne(() => PersonOrm, (p) => p.contacts)
  person!: PersonOrm;

  @Column({ name: 'person_comp_id' })
  personCompId!: number; // related person/company

  @ManyToOne(() => PersonOrm)
  personComp!: PersonOrm;

  @Column({ type: 'varchar' })
  type!: string; // relative, partner, etc.

  @Column({ name: 'relation_description', type: 'varchar', nullable: true })
  relationDescription!: string | null;
}








