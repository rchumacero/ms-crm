import { IsString, IsNumber, IsBoolean, IsDate, IsOptional, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateScheduleDto extends AuditDto {
  @IsUUID()
  commercialProductId!: string;
  @IsUUID()
  organizationId!: string;
  @IsOptional()
  @IsNumber()
  collaboratorId?: number | null;
  @IsString()
  dayCode!: string;
  @IsString()
  fromTime!: string;
  @IsString()
  toTime!: string;
  @IsString()
  status!: string;
  @IsOptional()
  @IsNumber()
  quantity?: number | null;
  @IsOptional()
  @IsString()
  unitMeasureCode?: string | null;
}

export class UpdateScheduleDto extends CreateScheduleDto {}
