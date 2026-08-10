import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateShoppingCartDto extends AuditDto {
  @IsUUID()
  vendorId!: string;
  @IsUUID()
  customerId!: string;
  @IsDate()
  shoppingDate!: Date;
  @IsString()
  status!: string;
}

export class UpdateShoppingCartDto extends CreateShoppingCartDto {}
