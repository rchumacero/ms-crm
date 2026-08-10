import { IsString, IsNumber, IsOptional, IsUUID } from "class-validator";
import { Transform } from "class-transformer";
import { AuditDto } from "../base.dto";

export class CreateSaleDetailDto extends AuditDto {
  @IsUUID()
  saleId!: string;

  @IsOptional()
  @Transform(({ value }) => (value === "" ? null : value))
  @IsUUID()
  shoppingCartDetailId?: string | null;

  @IsString()
  expenseIncomeCode!: string;

  @IsString()
  notes!: string;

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
