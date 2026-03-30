import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateContractDto extends AuditDto {
  @IsNumber()
  campaignId!: number;
  @IsNumber()
  customerId!: number;
  @IsOptional()
  @IsString()
  digitalContentCode?: string | null;
  @IsOptional()
  @IsNumber()
  order?: number | null;
}

export class UpdateContractDto extends CreateContractDto {}
