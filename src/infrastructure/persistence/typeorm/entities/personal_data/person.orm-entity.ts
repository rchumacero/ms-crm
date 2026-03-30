import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { CommunicationChannelOrm } from './communication-channel.orm-entity';
import { IdentificationOrm } from './identification.orm-entity';
import { PersonDigitalContentOrm } from './person-digital-content.orm-entity';
import { ContactOrm } from './contact.orm-entity';
import { WorkExperienceOrm } from './work-experience.orm-entity';
import { EconomicActivityOrm } from './economic-activity.orm-entity';
import { PaymentMethodOrm } from './payment-method.orm-entity';
import { OrganizationOrm } from './organization.orm-entity';

@Entity({ name: 'tperson' })
export class PersonOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  code!: string | null;

  @Column({ type: 'varchar', nullable: true })
  name1!: string | null;

  @Column({ type: 'varchar', nullable: true })
  name2!: string | null;

  @Column({ type: 'varchar', nullable: true })
  name3!: string | null;

  @Column({ type: 'varchar', nullable: true })
  surname1!: string | null;

  @Column({ type: 'varchar', nullable: true })
  surname2!: string | null;

  @Column({ type: 'varchar', nullable: true })
  surname3!: string | null;

  @Column({ type: 'date', nullable: true })
  birthdate!: Date | null;

  @Column({ type: 'varchar', nullable: true })
  gender!: string | null;

  @Column({ type: 'varchar' })
  type!: 'person' | 'company';

  @Column({ name: 'city_origin', type: 'varchar', nullable: true })
  cityOrigin!: string | null;

  @OneToMany(() => CommunicationChannelOrm, (cc) => cc.person)
  communicationChannels!: CommunicationChannelOrm[];

  @OneToMany(() => IdentificationOrm, (id) => id.person)
  identifications!: IdentificationOrm[];

  @OneToMany(() => PersonDigitalContentOrm, (pdc) => pdc.person)
  digitalContents!: PersonDigitalContentOrm[];

  @OneToMany(() => ContactOrm, (c) => c.person)
  contacts!: ContactOrm[];

  @OneToMany(() => WorkExperienceOrm, (we) => we.person)
  workExperiences!: WorkExperienceOrm[];

  @OneToMany(() => EconomicActivityOrm, (ea) => ea.person)
  economicActivities!: EconomicActivityOrm[];

  @OneToMany(() => PaymentMethodOrm, (pm) => pm.person)
  paymentMethods!: PaymentMethodOrm[];

  @OneToMany(() => OrganizationOrm, (o) => o.person)
  organizations!: OrganizationOrm[];
}



