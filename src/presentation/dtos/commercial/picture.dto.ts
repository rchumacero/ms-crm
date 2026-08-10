import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreatePictureDto extends AuditDto {
  @IsUUID()
  commercialProductId!: string;
  @IsString()
  digitalContentCode!: string;
  @IsOptional()
  @IsNumber()
  order?: number | null;
}

export class UpdatePictureDto extends CreatePictureDto {}
