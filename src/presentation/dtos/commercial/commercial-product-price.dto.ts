import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateCommercialProductPriceDto extends AuditDto {
  @IsUUID()
  commercialProductId!: string;
  @IsOptional()
  @IsNumber()
  minQuantity?: number | null;
  @IsOptional()
  @IsNumber()
  maxQuantity?: number | null;
  @IsOptional()
  @IsNumber()
  spread?: number | null;
  @IsOptional()
  @IsNumber()
  revenueAmount?: number | null;
}

export class UpdateCommercialProductPriceDto extends CreateCommercialProductPriceDto {}
