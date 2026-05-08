import { Column, Entity, Generated, JoinColumn, ManyToOne, OneToMany, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';
import { ScheduleOrm } from './schedule.orm-entity';

@Entity({ name: 'tmember' })
export class MemberOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'person_id', type: 'uuid' })
  personId!: string;

  @ManyToOne(() => PersonOrm)
  @JoinColumn({ name: 'person_id' })
  person!: PersonOrm;

  @Column({ name: 'member_id', type: 'uuid' })
  memberId!: string;

  @ManyToOne(() => PersonOrm)
  member!: PersonOrm;

  @Column({ type: 'varchar' })
  type!: string; //customer, provider, employee

  @OneToMany(() => ScheduleOrm, (s) => s.member)
  schedules!: ScheduleOrm[];
}
