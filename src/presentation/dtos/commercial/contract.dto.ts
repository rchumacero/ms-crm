import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateContractDto extends AuditDto {
  @IsUUID()
  campaignId!: string;
  @IsUUID()
  customerId!: string;
  @IsOptional()
  @IsString()
  digitalContentCode?: string | null;
  @IsOptional()
  @IsNumber()
  order?: number | null;
}

export class UpdateContractDto extends CreateContractDto {}
