import { IsString } from 'class-validator';

/** Campo `id` para DTOs de respuesta CRUD generados (CreateDto + id). */
export class CrudIdDto {
  @IsString()
  id!: string;
}
