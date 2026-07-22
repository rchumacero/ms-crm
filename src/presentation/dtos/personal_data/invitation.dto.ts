import { Transform } from 'class-transformer';
import { IsOptional, IsString, IsUUID, IsUrl, IsDateString, IsArray } from 'class-validator';
import { AuditDto } from '../base.dto';

function toProfilesArray(value: unknown): string[] | null | undefined {
  if (value == null) return value as null | undefined;
  if (Array.isArray(value)) {
    return value.map(String).map((p) => p.trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value.split(',').map((p) => p.trim()).filter(Boolean);
  }
  return [];
}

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
  @Transform(({ value }) => toProfilesArray(value))
  @IsArray()
  @IsString({ each: true })
  profiles?: string[] | null;
}

export class UpdateInvitationDto extends CreateInvitationDto {}
