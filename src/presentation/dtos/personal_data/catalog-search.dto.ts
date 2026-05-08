import { IsNotEmpty, IsUUID } from 'class-validator';

export class CatalogSearchDto {
  @IsNotEmpty()
  @IsUUID()
  vendorId!: string;
}
