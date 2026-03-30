import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateScheduleDto extends AuditDto {
  @IsNumber()
  commercialProductId!: number;
  @IsNumber()
  organizationId!: number;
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
