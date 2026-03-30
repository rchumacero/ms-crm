import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateCommercialProductDto extends AuditDto {
  @IsNumber()
  campaignId!: number;
  @IsString()
  code!: string;
  @IsString()
  name!: string;
  @IsOptional()
  @IsString()
  description?: string | null;
  @IsString()
  priceType!: string;
  @IsOptional()
  @IsNumber()
  totalCost?: number | null;
  @IsOptional()
  @IsString()
  attentionGroupCode?: string | null;
  @IsOptional()
  @IsString()
  channelCode?: string | null;
}

export class UpdateCommercialProductDto extends CreateCommercialProductDto {}
