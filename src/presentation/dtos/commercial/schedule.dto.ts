import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { Type, Transform } from "class-transformer";
import { AuditDto } from "../base.dto";

export class CreateScheduleDto extends AuditDto {
  @IsUUID()
  organizationId!: string;
  @IsOptional()
  @Transform(({ value }) => (value === "" ? null : value))
  @IsUUID()
  collaboratorId?: string | null;
  @IsOptional()
  @Transform(({ value }) => (value === "" ? null : value))
  @IsUUID()
  commercialProductId?: string | null;
  @IsDate()
  @Type(() => Date)
  fromDate!: Date;
  @IsDate()
  @Type(() => Date)
  toDate!: Date;
  @IsString()
  status!: string;
  @IsOptional()
  @IsNumber()
  quantity?: number | null;
  @IsOptional()
  @IsDate()
  @Type(() => Date)
  until?: Date | null;
  @IsOptional()
  @IsString()
  type?: string | null;

  @IsOptional()
  @IsString()
  notes?: string | null;
}

export class UpdateScheduleDto extends CreateScheduleDto {}
