import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreatePictureDto extends AuditDto {
  @IsNumber()
  commercialProductId!: number;
  @IsString()
  digitalContentCode!: string;
  @IsOptional()
  @IsNumber()
  order?: number | null;
}

export class UpdatePictureDto extends CreatePictureDto {}
