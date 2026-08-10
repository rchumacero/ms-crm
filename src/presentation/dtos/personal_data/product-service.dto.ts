import {
  IsInt,
  IsOptional,
  IsString,
  IsDateString,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateProductServiceDto extends AuditDto {
  @IsUUID()
  personId!: string; // person/organization offering the service

  @IsString()
  productServiceCode!: string;

  @IsOptional()
  @IsDateString()
  fromDate?: string | null;

  @IsOptional()
  @IsDateString()
  toDate?: string | null;
}

export class UpdateProductServiceDto extends CreateProductServiceDto {}
