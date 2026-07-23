import { IsString, IsNumber, IsBoolean, IsDate, IsOptional, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateCampaignProductDto extends AuditDto {
  @IsUUID()
  commercialProductId!: string;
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

  @IsOptional()
  @IsString()
  planScheduleCode?: string | null;

  @IsOptional()
  @IsString()
  warehouseCode?: string | null;

  @IsOptional()
  @IsString()
  itemCode?: string | null;
}

export class UpdateCampaignProductDto extends CreateCampaignProductDto { }
