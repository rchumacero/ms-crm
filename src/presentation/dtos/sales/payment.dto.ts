import { IsString, IsNumber, IsDate, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';
import { AuditDto } from '../base.dto';

export class CreatePaymentDto extends AuditDto {
  @IsUUID()
  saleId!: string;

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

export class UpdatePaymentDto extends CreatePaymentDto {}
