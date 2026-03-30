import { IsInt, IsOptional, IsString, IsNumber } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateEconomicActivityDto extends AuditDto {
  @IsInt()
  personId!: number;

  @IsString()
  paramEconomicActCode!: string;

  @IsOptional()
  @IsString()
  type?: string | null;

  @IsOptional()
  @IsNumber()
  priority?: number | null;
}

export class UpdateEconomicActivityDto extends CreateEconomicActivityDto {}








