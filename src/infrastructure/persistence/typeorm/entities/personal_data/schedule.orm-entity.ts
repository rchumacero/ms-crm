import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { MemberOrm } from './member.orm-entity';

@Entity({ name: 'tschedule' })
export class ScheduleOrm extends BaseAuditColumns {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'member_id' })
  memberId!: number;

  @ManyToOne(() => MemberOrm, (m) => m.schedules)
  member!: MemberOrm;

  @Column({ name: 'day_code', type: 'varchar' })
  dayCode!: string;

  @Column({ name: 'from_hour', type: 'varchar', nullable: true })
  fromHour!: string | null;

  @Column({ name: 'to_hour', type: 'varchar', nullable: true })
  toHour!: string | null;
}








