import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateCampaignDto extends AuditDto {
  @IsNumber()
  vendorId!: number;
  @IsString()
  code!: string;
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
  @IsNumber()
  personId?: number | null;
}

export class UpdateCampaignDto extends CreateCampaignDto {}
