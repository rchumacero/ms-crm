import { applyDecorators, Type } from '@nestjs/common';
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

export interface ApiGetByIdDocOptions {
  summary?: string;
  description?: string;
  idType?: SwaggerIdType;
}

export const ApiGetByIdDoc = (
  responseDto: Type<unknown>,
  options: ApiGetByIdDocOptions = {},
) => {
  const {
    summary = 'Obtener registro por ID',
    description = 'Registro encontrado',
    idType = 'string',
  } = options;

  const idConfig = getSwaggerIdConfig(idType);

  return applyDecorators(
    ApiOperation({ summary, description }),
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
    ApiNotFoundResponse({
      status: 404,
      description: 'Registro no encontrado',
    }),
    ApiBadRequestResponse({
      status: 400,
      description: 'Parámetros inválidos',
    }),
    ApiInternalServerErrorResponse({
      status: 500,
      description: 'Error interno del servidor',
    }),
    ApiOkResponse({
      status: 200,
      description,
      type: responseDto,
    }),
  );
};
