import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateShoppingCartDetailDto extends AuditDto {
  @IsNumber()
  shoppingCartId!: number;
  @IsNumber()
  commercialProductId!: number;
  @IsOptional()
  @IsNumber()
  scheduleId?: number | null;
  @IsDate()
  dateShopping!: Date;
  @IsString()
  status!: string;
}

export class UpdateShoppingCartDetailDto extends CreateShoppingCartDetailDto {}
