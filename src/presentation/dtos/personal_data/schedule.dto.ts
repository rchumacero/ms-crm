import { IsInt, IsOptional, IsString } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateScheduleDto extends AuditDto {
  @IsInt()
  memberId!: number;

  @IsString()
  dayCode!: string;

  @IsOptional()
  @IsString()
  fromHour?: string | null;

  @IsOptional()
  @IsString()
  toHour?: string | null;
}

export class UpdateScheduleDto extends CreateScheduleDto {}








