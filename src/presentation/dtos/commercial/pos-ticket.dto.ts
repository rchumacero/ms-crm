import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreatePosTicketDto extends AuditDto {
  @IsUUID()
  organizationId!: string;
  @IsNumber()
  customerTicketId!: number;
  @IsString()
  status!: string;
  @IsDate()
  attentionDate!: Date;
}

export class UpdatePosTicketDto extends CreatePosTicketDto {}
