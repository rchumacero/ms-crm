import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateCommercialProductDto extends AuditDto {
  @IsUUID()
  campaignId!: string;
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
  channelCode?: string | null;

  @IsOptional()
  @IsString()
  scheduleTypeCode?: string | null;

  @IsOptional()
  @IsString()
  timeBasedCode?: string | null;

  @IsOptional()
  @IsString()
  planScheduleCode?: string | null;

  @IsOptional()
  @IsString()
  requireConfirmationCode?: string | null;

  @IsOptional()
  @IsString()
  warehouseCode?: string | null;

  @IsOptional()
  campaignProducts?: any[];

  @IsOptional()
  campaignProduct?: any;
}

export class UpdateCommercialProductDto extends CreateCommercialProductDto {}
