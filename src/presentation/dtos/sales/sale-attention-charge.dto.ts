import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateSaleAttentionChargeDto extends AuditDto {
  @IsNumber()
  saleId!: number;
  @IsNumber()
  attentionChargeId!: number;
  @IsNumber()
  chargeAmount!: number;
}

export class UpdateSaleAttentionChargeDto extends CreateSaleAttentionChargeDto {}
