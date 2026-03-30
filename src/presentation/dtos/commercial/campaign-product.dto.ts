import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateCampaignProductDto extends AuditDto {
  @IsNumber()
  commercialProductId!: number;
  @IsString()
  productCode!: string;
  @IsOptional()
  @IsNumber()
  cost?: number | null;
  @IsOptional()
  @IsNumber()
  quantity?: number | null;
  @IsOptional()
  @IsString()
  unitMeasureCode?: string | null;
  @IsOptional()
  @IsString()
  configurationCode?: string | null;
}

export class UpdateCampaignProductDto extends CreateCampaignProductDto {}
