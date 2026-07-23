import { IsString, IsNumber, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateExtraChargeDto extends AuditDto {
  @IsUUID()
  saleId!: string;

  @IsString()
  description!: string;

  @IsNumber()
  chargeAmount!: number;

  @IsString()
  expenseIncomeCode!: string;
}

export class UpdateExtraChargeDto extends CreateExtraChargeDto {}
