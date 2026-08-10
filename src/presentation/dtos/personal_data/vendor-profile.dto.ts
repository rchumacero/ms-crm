import { IsOptional, IsString, IsUUID, IsUrl } from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateVendorProfileDto extends AuditDto {
  @IsUUID()
  personId!: string;

  @IsOptional()
  @IsString()
  logo?: string | null;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  timezone?: string | null;

  @IsOptional()
  @IsString()
  language?: string | null;

  @IsOptional()
  @IsString()
  theme?: string | null;

  @IsOptional()
  @IsString()
  primaryColour?: string | null;

  @IsOptional()
  @IsString()
  secondaryColour?: string | null;

  @IsOptional()
  @IsString()
  tertiaryColour?: string | null;

  @IsOptional()
  @IsUrl()
  url?: string | null;
}

export class UpdateVendorProfileDto extends CreateVendorProfileDto {}
