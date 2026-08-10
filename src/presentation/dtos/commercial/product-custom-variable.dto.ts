import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateProductCustomVariableDto extends AuditDto {
  @IsUUID()
  campaignProductId!: string;
  @IsString()
  name!: string;
  @IsString()
  value!: string;
  @IsOptional()
  @IsNumber()
  order?: number | null;
  @IsString()
  type!: string;
  @IsOptional()
  @IsString()
  parameterCode?: string | null;
}

export class UpdateProductCustomVariableDto extends CreateProductCustomVariableDto {}
