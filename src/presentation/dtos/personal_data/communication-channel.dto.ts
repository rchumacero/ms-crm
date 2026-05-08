import { IsInt, IsOptional, IsString, IsNumber, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateCommunicationChannelDto extends AuditDto {
  @IsUUID()
  personId!: string;

  @IsString()
  type!: string;

  @IsString()
  contactData!: string; // JSON structure

  @IsOptional()
  @IsNumber()
  priority?: number | null;

  @IsOptional()
  @IsString()
  kind?: string | null;
}

export class UpdateCommunicationChannelDto extends CreateCommunicationChannelDto {}







