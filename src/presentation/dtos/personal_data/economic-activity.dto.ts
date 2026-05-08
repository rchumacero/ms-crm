import { IsInt, IsOptional, IsString, IsNumber, IsUUID } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateEconomicActivityDto extends AuditDto {
  @IsUUID()
  personId!: string;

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








