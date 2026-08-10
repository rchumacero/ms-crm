import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDate,
  IsOptional,
  IsUUID,
} from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateShoppingCartDetailDto extends AuditDto {
  @IsUUID()
  shoppingCartId!: string;
  @IsUUID()
  commercialProductId!: string;
  @IsOptional()
  @IsUUID()
  scheduleId?: string | null;
  @IsDate()
  dateShopping!: Date;
  @IsString()
  status!: string;
}

export class UpdateShoppingCartDetailDto extends CreateShoppingCartDetailDto {}
