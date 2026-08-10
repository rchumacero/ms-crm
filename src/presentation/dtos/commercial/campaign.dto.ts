import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateCampaignDto extends AuditDto {
  @IsUUID()
  vendorId!: string;
  @IsString()
  code!: string;
  @IsOptional()
  @IsString()
  categoryCode?: string | null;
  @IsString()
  name!: string;
  @IsDate()
  fromDate!: Date;
  @IsOptional()
  @IsDate()
  toDate?: Date | null;
  @IsOptional()
  @IsString()
  currencyCode?: string | null;
  @IsOptional()
  @IsNumber()
  defaultSpreadPercent?: number | null;
  @IsString()
  status!: string;
  @IsOptional()
  @IsNumber()
  priority?: number | null;
  @IsOptional()
  @IsUUID()
  personId?: string | null;
}

export class UpdateCampaignDto extends CreateCampaignDto {}
