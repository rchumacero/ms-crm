import { IsString, IsNotEmpty } from 'class-validator';

export class CatalogSearchDto {
  @IsNotEmpty()
  @IsString()
  vendorCode!: string;
}
