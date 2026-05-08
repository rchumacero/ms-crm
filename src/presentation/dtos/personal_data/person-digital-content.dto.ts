import { IsInt, IsOptional, IsString, IsNumber, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreatePersonDigitalContentDto extends AuditDto {
  @IsUUID()
  personId!: string;

  @IsString()
  digitalContentCode!: string;

  @IsOptional()
  @IsNumber()
  priority?: number | null;

  @IsString()
  type!: string; // small_logo, logo, big_logo, icon, image
}

export class UpdatePersonDigitalContentDto extends CreatePersonDigitalContentDto {}








