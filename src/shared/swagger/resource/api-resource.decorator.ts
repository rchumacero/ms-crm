import { applyDecorators } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { ApiCrudDocs, ApiCrudDocsOptions } from '../crud/api-crud-docs.decorator';
import { CrudSwaggerDtoConfig } from '../crud/crud-dto.config';

export type { CrudSwaggerDtoConfig } from '../crud/crud-dto.config';

export interface ApiResourceDocOptions {
  tag: string;
  auth?: boolean;
}

export interface ApiCrudResourceOptions
  extends ApiResourceDocOptions,
    ApiCrudDocsOptions {
  dtos: CrudSwaggerDtoConfig;
}

export function ApiResourceDoc(options: ApiResourceDocOptions): ClassDecorator {
  const decorators: ClassDecorator[] = [
    ApiTags(options.tag),
    ApiUnauthorizedResponse({ description: 'No autorizado' }),
    ApiForbiddenResponse({ description: 'No tiene permisos suficientes' }),
    ApiInternalServerErrorResponse({ description: 'Error interno del servidor' }),
  ];

  if (options.auth !== false) {
    decorators.push(ApiBearerAuth());
  }

  return applyDecorators(...decorators);
}

/**
 * Un solo decorador para controladores CRUD:
 * tag, auth, errores comunes y DTOs en body/respuestas.
 */
export function ApiCrudResource(options: ApiCrudResourceOptions): ClassDecorator {
  const { dtos, idType, ...resourceOptions } = options;
  return applyDecorators(
    ApiResourceDoc(resourceOptions),
    ApiCrudDocs(dtos, { idType }),
  );
}
