import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreatePosTicketDto extends AuditDto {
  @IsNumber()
  organizationId!: number;
  @IsNumber()
  customerTicketId!: number;
  @IsString()
  status!: string;
  @IsDate()
  attentionDate!: Date;
}

export class UpdatePosTicketDto extends CreatePosTicketDto {}
