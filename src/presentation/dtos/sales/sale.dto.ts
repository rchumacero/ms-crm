import { IsString, IsNumber, IsBoolean, IsDate, IsOptional } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateSaleDto extends AuditDto {
  @IsOptional()
  @IsNumber()
  personId?: number | null;
  @IsNumber()
  customerId!: number;
  @IsDate()
  saleDate!: Date;
  @IsOptional()
  @IsString()
  customerName?: string | null;
  @IsOptional()
  @IsString()
  customerDocumentNumber?: string | null;
  @IsString()
  status!: string;
  @IsString()
  paymentMethodCode!: string;
}

export class UpdateSaleDto extends CreateSaleDto {}
