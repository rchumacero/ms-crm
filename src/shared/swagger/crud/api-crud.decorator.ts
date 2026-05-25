import { Type } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiExtraModels,
  ApiForbiddenResponse,
  ApiInternalServerErrorResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { SwaggerIdType } from '../helper/swagger-id.helper';
import { ApiCrudDocs, ApiCrudDocsOptions } from './api-crud-docs.decorator';
import { CrudSwaggerDtoConfig } from './crud-dto.config';

export interface ApiCrudDocOptions extends ApiCrudDocsOptions {
  tag?: string;
  auth?: boolean;
  createDto?: Type<object>;
  updateDto?: Type<object>;
  responseDto?: Type<object>;
}

 
export const ApiCrudDoc = (options: ApiCrudDocOptions = {}): ClassDecorator => {
  return (target) => {
    const {
      tag,
      auth = true,
      createDto,
      updateDto,
      responseDto,
      idType,
    } = options;

    if (tag) {
      ApiTags(tag)(target);
    }

    if (auth) {
      ApiBearerAuth()(target);
      ApiUnauthorizedResponse({ description: 'No autorizado' })(target);
      ApiForbiddenResponse({ description: 'No tiene permisos suficientes' })(
        target,
      );
      ApiInternalServerErrorResponse({
        description: 'Error interno del servidor',
      })(target);
    }

    const models = [createDto, updateDto, responseDto].filter(
      Boolean,
    ) as Type<unknown>[];

    if (models.length > 0) {
      ApiExtraModels(...models)(target);
    }

    if (createDto && updateDto) {
      const dtos: CrudSwaggerDtoConfig = {
        create: createDto,
        update: updateDto,
        response: responseDto,
      };
      ApiCrudDocs(dtos, { idType })(target);
    }
  };
};

export type { SwaggerIdType };
