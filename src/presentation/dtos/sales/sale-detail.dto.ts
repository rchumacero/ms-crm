import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateSaleDetailDto extends AuditDto {
  @IsNumber()
  saleId!: number;
  @IsNumber()
  shoppingCartDetailId!: number;
  @IsOptional()
  @IsString()
  description?: string | null;
  @IsNumber()
  quantity!: number;
  @IsString()
  unitMeasureCode!: string;
  @IsNumber()
  costAmount!: number;
  @IsNumber()
  revenueAmount!: number;
  @IsNumber()
  discountAmount!: number;
  @IsNumber()
  priceAmount!: number;
  @IsString()
  status!: string;
}

export class UpdateSaleDetailDto extends CreateSaleDetailDto {}
