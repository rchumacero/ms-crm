import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateCustomerTicketDto extends AuditDto {
  @IsUUID()
  commercialProductId!: string;
  @IsOptional()
  @IsUUID()
  customerId?: string | null;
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
