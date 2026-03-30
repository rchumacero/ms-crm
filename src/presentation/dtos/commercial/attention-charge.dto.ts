import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateAttentionChargeDto extends AuditDto {
  @IsNumber()
  commercialProductId!: number;
  @IsString()
  chargeCode!: string;
  @IsNumber()
  chargeAmount!: number;
  @IsOptional()
  @IsNumber()
  spreadPercent?: number | null;
  @IsOptional()
  @IsBoolean()
  optional?: boolean | null;
}

export class UpdateAttentionChargeDto extends CreateAttentionChargeDto {}
