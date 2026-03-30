import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateCustomerTicketDto extends AuditDto {
  @IsNumber()
  commercialProductId!: number;
  @IsOptional()
  @IsNumber()
  customerId?: number | null;
  @IsDate()
  ticketDate!: Date;
  @IsString()
  ticketNumber!: string;
  @IsString()
  status!: string;
  @IsOptional()
  @IsString()
  priorityCode?: string | null;
}

export class UpdateCustomerTicketDto extends CreateCustomerTicketDto {}
