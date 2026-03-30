import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateScheduleCollaboratorDto extends AuditDto {
  @IsNumber()
  organizationProductServiceId!: number;
  @IsNumber()
  collaboratorId!: number;
  @IsString()
  status!: string;
}

export class UpdateScheduleCollaboratorDto extends CreateScheduleCollaboratorDto {}
