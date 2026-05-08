import { IsString, IsNumber, IsBoolean, IsDate, IsOptional, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateCollaboratorDto extends AuditDto {
  @IsUUID()
  commercialProductId!: string;
  @IsUUID()
  employeeId!: string;
  @IsOptional()
  @IsString()
  type?: string | null;
  @IsString()
  status!: string;
  @IsOptional()
  @IsNumber()
  feeAmount?: number | null;
  @IsOptional()
  @IsString()
  currencyCode?: string | null;
  @IsOptional()
  @IsString()
  appointmentTime?: string | null;
  @IsOptional()
  @IsString()
  unitMeasureCode?: string | null;
}

export class UpdateCollaboratorDto extends CreateCollaboratorDto {}
