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
import { API_USER_ID_HEADER } from './audit-header.decorator';
import { apiJsonRequestBody } from './api-body-schema.helper';

export interface ApiPatchDocOptions {
  summary?: string;
  description?: string;
  idType?: SwaggerIdType;
  withUserHeader?: boolean;
}

export const ApiPatchDoc = (
  updateDto?: Type<unknown>,
  responseDto?: Type<unknown>,
  options: ApiPatchDocOptions = {},
) => {
  const {
    summary = 'Actualizar parcialmente un registro',
    description = 'Registro actualizado correctamente',
    idType = 'string',
    withUserHeader = false,
  } = options;

  const idConfig = getSwaggerIdConfig(idType);

  const decorators: MethodDecorator[] = [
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
      description: 'Datos inválidos enviados en la solicitud',
    }),
    ApiInternalServerErrorResponse({
      status: 500,
      description: 'Error interno del servidor',
    }),
  ];

  if (withUserHeader) {
    decorators.push(API_USER_ID_HEADER);
  }

  if (updateDto) {
    decorators.push(
      apiJsonRequestBody(updateDto, 'Datos del registro a actualizar'),
    );
  }

  if (responseDto) {
    decorators.push(
      ApiOkResponse({
        status: 200,
        description,
        type: responseDto,
      }),
    );
  } else {
    decorators.push(
      ApiOkResponse({
        status: 200,
        description,
      }),
    );
  }

  return applyDecorators(...decorators);
};
