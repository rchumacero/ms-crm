import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';

@Entity({ name: 'tcommunication_channel' })
export class CommunicationChannelOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm, (p) => p.communicationChannels)
  person!: PersonOrm;

  @Column({ type: 'varchar' })
  type!: string;

  @Column({ name: 'contact_data', type: 'text' })
  contactData!: string; // JSON structure

  @Column({ type: 'integer', nullable: true })
  priority!: number | null;

  @Column({ type: 'varchar', nullable: true })
  kind!: string | null;
}







