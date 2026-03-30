import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { PersonOrm } from './person.orm-entity';
import { ScheduleOrm } from './schedule.orm-entity';

@Entity({ name: 'tmember' })
export class MemberOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'person_id' })
  personId!: number;

  @ManyToOne(() => PersonOrm)
  person!: PersonOrm;

  @Column({ name: 'member_id' })
  memberId!: number;

  @ManyToOne(() => PersonOrm)
  member!: PersonOrm;

  @Column({ type: 'varchar' })
  type!: string; //customer, provider, employee

  @OneToMany(() => ScheduleOrm, (s) => s.member)
  schedules!: ScheduleOrm[];
}
