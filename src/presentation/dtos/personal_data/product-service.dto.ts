import { IsInt, IsOptional, IsString, IsDateString } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateProductServiceDto extends AuditDto {
  @IsInt()
  personId!: number; // person/organization offering the service

  @IsString()
  productServiceCode!: string;

  @IsOptional()
  @IsDateString()
  fromDate?: string | null;

  @IsOptional()
  @IsDateString()
  toDate?: string | null;
}

export class UpdateProductServiceDto extends CreateProductServiceDto {}








