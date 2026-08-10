import {
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateWorkExperienceDto extends AuditDto {
  @IsUUID()
  personId!: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  positionCode?: string | null;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsDateString()
  fromDate?: string | null;

  @IsOptional()
  @IsDateString()
  toDate?: string | null;
}

export class UpdateWorkExperienceDto extends CreateWorkExperienceDto {}
