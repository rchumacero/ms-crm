import {
  IsOptional,
  IsString,
  IsUUID,
  IsUrl,
  IsDateString,
  IsArray,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateInvitationDto extends AuditDto {
  @IsUUID()
  personId!: string;

  @IsOptional()
  @IsUrl()
  url?: string | null;

  @IsOptional()
  @IsDateString()
  fromDate?: string | null;

  @IsOptional()
  @IsDateString()
  toDate?: string | null;

  @IsOptional()
  @IsString()
  subjectNotify?: string | null;

  @IsOptional()
  @IsString()
  bodyNotify?: string | null;

  @IsOptional()
  @IsString()
  to?: string | null;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  profiles?: string[] | null;
}

export class UpdateInvitationDto extends CreateInvitationDto {}
