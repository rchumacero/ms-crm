import {
  IsString,
  IsDate,
  IsUUID,
  IsArray,
  ValidateNested,
  ArrayMinSize,
  IsOptional,
  IsNumber,
} from "class-validator";
import { Type, Transform } from "class-transformer";
import { AuditDto } from "../base.dto";

export class CreateSaleDetailInputDto {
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

export class CreateExtraChargeInputDto {
  @IsOptional()
  @IsUUID()
  saleId?: string;

  @IsString()
  description!: string;

  @IsNumber()
  chargeAmount!: number;

  @IsString()
  expenseIncomeCode!: string;
}

export class CreatePaymentInputDto {
  @IsOptional()
  @IsUUID()
  saleId?: string;

  @IsDate()
  @Type(() => Date)
  paymentDate!: Date;

  @IsNumber()
  order!: number;

  @IsNumber()
  priceAmount!: number;

  @IsNumber()
  interestAmount!: number;

  @IsString()
  status!: string;
}

export class CreateSaleDto extends AuditDto {
  @IsUUID()
  vendorId!: string;

  @IsUUID()
  customerId!: string;

  @IsDate()
  @Type(() => Date)
  saleDate!: Date;

  @IsString()
  customerName!: string;

  @IsString()
  customerDocumentNumber!: string;

  @IsString()
  status!: string;

  @IsString()
  paymentMethodCode!: string;

  @IsString()
  currencyCode!: string;

  @IsOptional()
  @IsString()
  typePayment?: string | null;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateSaleDetailInputDto)
  saleDetails!: CreateSaleDetailInputDto[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateExtraChargeInputDto)
  extraCharges?: CreateExtraChargeInputDto[];

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreatePaymentInputDto)
  payments!: CreatePaymentInputDto[];
}

export class UpdateSaleDto extends CreateSaleDto {}
