import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreatePromoDto extends AuditDto {
  @IsNumber()
  commercialProductId!: number;
  @IsString()
  code!: string;
  @IsDate()
  fromDate!: Date;
  @IsOptional()
  @IsDate()
  toDate?: Date | null;
  @IsString()
  status!: string;
  @IsOptional()
  @IsNumber()
  discountAmount?: number | null;
  @IsOptional()
  @IsNumber()
  discountPercent?: number | null;
}

export class UpdatePromoDto extends CreatePromoDto {}
