import { IsInt, IsString } from 'class-validator';
import { AuditDto } from '../base.dto';

export class CreateProductServiceSpecialityDto extends AuditDto {
  @IsInt()
  productServiceId!: number;

  @IsInt()
  economicActivityId!: number;
}

export class UpdateProductServiceSpecialityDto extends CreateProductServiceSpecialityDto {}








