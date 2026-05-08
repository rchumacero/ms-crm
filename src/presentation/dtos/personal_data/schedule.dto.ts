import { IsInt, IsOptional, IsString, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateScheduleDto extends AuditDto {
  @IsUUID()
  memberId!: string;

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








