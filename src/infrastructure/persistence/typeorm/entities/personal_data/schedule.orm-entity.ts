import { Column, Entity, Generated, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { BaseAuditColumns } from '../base-audit.columns';
import { MemberOrm } from './member.orm-entity';

@Entity({ name: 'tschedule' })
export class ScheduleOrm extends BaseAuditColumns {
  @PrimaryColumn({ type: 'uuid' })
  @Generated('uuid')
  id!: string;

  @Column({ name: 'member_id', type: 'uuid' })
  memberId!: string;

  @ManyToOne(() => MemberOrm, (m) => m.schedules)
  @JoinColumn({ name: 'member_id' })
  member!: MemberOrm;

  @Column({ name: 'day_code', type: 'varchar' })
  dayCode!: string;

  @Column({ name: 'from_hour', nullable: true, type: 'varchar' })
  fromHour!: string | null;

  @Column({ name: 'to_hour', nullable: true, type: 'varchar' })
  toHour!: string | null;
}








