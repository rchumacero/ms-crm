import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateCollaboratorDto extends AuditDto {
  @IsNumber()
  commercialProductId!: number;
  @IsNumber()
  employeeId!: number;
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
