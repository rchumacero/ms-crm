import { ApiExtraModels } from '@nestjs/swagger';

import {
  ApiDeleteDoc,
  ApiGetByIdDoc,
  ApiGetListDoc,
  ApiPatchDoc,
  ApiPostDoc,
  ApiPutDoc,
} from '../methods';
import { SwaggerIdType } from '../helper/swagger-id.helper';
import {
  CrudSwaggerDtoConfig,
  resolveCrudSwaggerDtos,
} from './crud-dto.config';
import {
  applyMethodDecorators,
  CRUD_METHODS,
  CRUD_ROUTE_DECORATORS,
  inheritCrudMethod,
} from './crud-inherit.helper';

export type { CrudSwaggerDtoConfig } from './crud-dto.config';

export interface ApiCrudDocsOptions {
  idType?: SwaggerIdType;
}

function crudMethodDecorators(
  dtos: ReturnType<typeof resolveCrudSwaggerDtos>,
  options: ApiCrudDocsOptions,
): Record<(typeof CRUD_METHODS)[number], MethodDecorator[]> {
  const { idType = 'string' } = options;
  const mutationHeader = { withUserHeader: true as const };

  return {
    findAll: [
      ApiGetListDoc(dtos.response, {
        withFilter: true,
        withPersonId: true,
        listFormat: 'oneOf',
      }),
    ],
    findOne: [ApiGetByIdDoc(dtos.response, { idType })],
    create: [
      ApiPostDoc(dtos.create, dtos.response, mutationHeader),
    ],
    update: [
      ApiPatchDoc(dtos.update, dtos.response, { idType, ...mutationHeader }),
    ],
    updatePut: [
      ApiPutDoc(dtos.update, dtos.response, { idType, ...mutationHeader }),
    ],
    delete: [ApiDeleteDoc({ idType, ...mutationHeader })],
  };
}


export function ApiCrudDocs(
  dtos: CrudSwaggerDtoConfig,
  options: ApiCrudDocsOptions = {},
): ClassDecorator {
  const resolved = resolveCrudSwaggerDtos(dtos);
  const methodDocs = crudMethodDecorators(resolved, options);

  return (target) => {
    ApiExtraModels(resolved.response, resolved.create, resolved.update)(target);

    for (const method of CRUD_METHODS) {
      inheritCrudMethod(target, target.prototype, method);
      applyMethodDecorators(target.prototype, method, [
        ...CRUD_ROUTE_DECORATORS[method],
        ...methodDocs[method],
      ]);
    }
  };
}
