import { IsInt, IsOptional, IsString, IsNumber } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreatePaymentMethodDto extends AuditDto {
  @IsInt()
  personId!: number;

  @IsString()
  name!: string;

  @IsString()
  paymentData!: string; // JSON structure

  @IsOptional()
  @IsString()
  type?: string | null;

  @IsOptional()
  @IsNumber()
  priority?: number | null;
}

export class UpdatePaymentMethodDto extends CreatePaymentMethodDto {}








