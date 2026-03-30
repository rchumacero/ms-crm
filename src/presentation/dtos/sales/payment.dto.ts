import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreatePaymentDto extends AuditDto {
  @IsNumber()
  saleId!: number;
  @IsDate()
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

export class UpdatePaymentDto extends CreatePaymentDto {}
