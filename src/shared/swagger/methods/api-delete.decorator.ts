import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { getSwaggerIdConfig, SwaggerIdType } from '../helper/swagger-id.helper';
import { API_USER_ID_HEADER } from './audit-header.decorator';

export interface ApiDeleteDocOptions {
  idType?: SwaggerIdType;
  withUserHeader?: boolean;
}

export const ApiDeleteDoc = (options: ApiDeleteDocOptions = {}) => {
  const { idType = 'string', withUserHeader = false } = options;

  const idConfig = getSwaggerIdConfig(idType);

  const decorators: MethodDecorator[] = [
    ApiOperation({ summary: 'Eliminar registro' }),
    ApiParam({
      name: 'id',
      required: true,
      example: idConfig.example,
      description: idConfig.description,
    }),
    ApiUnauthorizedResponse({
      status: 401,
      description: 'No autorizado',
    }),
    ApiOkResponse({
      status: 200,
      description: 'Registro eliminado correctamente',
    }),
    ApiNotFoundResponse({
      status: 404,
      description: 'Registro no encontrado',
    }),
    ApiBadRequestResponse({
      status: 400,
      description: 'Error al eliminar el registro',
    }),
    ApiInternalServerErrorResponse({
      status: 500,
      description: 'Error interno del servidor',
    }),
  ];

  if (withUserHeader) {
    decorators.splice(1, 0, API_USER_ID_HEADER);
  }

  return applyDecorators(...decorators);
};
