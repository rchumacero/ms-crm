import { IsOptional, IsString, IsDateString } from 'class-validator';

export class AuditDto {
  @IsOptional()
  @IsString()
  createdBy?: string | null;

  @IsOptional()
  @IsDateString()
  createdAt?: string | null;

  @IsOptional()
  @IsString()
  updatedBy?: string | null;

  @IsOptional()
  @IsDateString()
  updatedAt?: string | null;

  @IsOptional()
  @IsString()
  deletedBy?: string | null;

  @IsOptional()
  @IsDateString()
  deletedAt?: string | null;
}








