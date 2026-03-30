import { IsInt, IsOptional, IsString, IsDateString } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateWorkExperienceDto extends AuditDto {
  @IsInt()
  personId!: number;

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








