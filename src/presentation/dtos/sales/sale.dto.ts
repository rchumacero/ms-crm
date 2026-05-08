import { IsString, IsNumber, IsBoolean, IsDate, IsOptional, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateSaleDto extends AuditDto {
  @IsOptional()
  @IsUUID()
  personId?: string | null;
  @IsUUID()
  customerId!: string;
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
