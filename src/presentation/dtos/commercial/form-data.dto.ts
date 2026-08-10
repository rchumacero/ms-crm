import { IsOptional, IsString, IsUUID, IsObject } from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateFormDataDto extends AuditDto {
  @IsUUID()
  taskId!: string;

  @IsOptional()
  @IsString()
  key?: string | null;

  @IsOptional()
  @IsString()
  value?: string | null;

  @IsOptional()
  @IsObject()
  metaData?: any | null;
}

export class UpdateFormDataDto extends CreateFormDataDto {}

export class FormDataResponseDto extends CreateFormDataDto {
  id!: string;
}
