import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateShoppingCartDto extends AuditDto {
  @IsNumber()
  vendorId!: number;
  @IsNumber()
  customerId!: number;
  @IsDate()
  shoppingDate!: Date;
  @IsString()
  status!: string;
}

export class UpdateShoppingCartDto extends CreateShoppingCartDto {}
