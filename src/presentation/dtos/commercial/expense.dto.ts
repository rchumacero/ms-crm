import { IsOptional, IsString, IsNumber, IsUUID } from "class-validator";
import { AuditDto } from "../base.dto";

export class CreateExpenseDto extends AuditDto {
  @IsUUID()
  caseId!: string;

  @IsOptional()
  @IsString()
  expenseCode?: string | null;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsNumber()
  amount?: number | null;

  @IsOptional()
  @IsString()
  currencyCode?: string | null;
}

export class UpdateExpenseDto extends CreateExpenseDto {}

export class ExpenseResponseDto extends CreateExpenseDto {
  id!: string;
}
