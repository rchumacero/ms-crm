import { IsInt, IsOptional, IsString, IsNumber } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateIdentificationDto extends AuditDto {
  @IsInt()
  personId!: number;

  @IsString()
  type!: string; // param CI, NIT, etc.

  @IsString()
  numberIdent!: string;

  @IsOptional()
  @IsString()
  prefix?: string | null;

  @IsOptional()
  @IsString()
  sufix?: string | null;

  @IsOptional()
  @IsNumber()
  priority?: number | null;
}

export class UpdateIdentificationDto extends CreateIdentificationDto {}








