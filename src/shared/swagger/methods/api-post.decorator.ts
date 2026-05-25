import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

import { API_USER_ID_HEADER } from './audit-header.decorator';
import { apiJsonRequestBody } from './api-body-schema.helper';

export interface ApiPostDocOptions {
  summary?: string;
  description?: string;
  withUserHeader?: boolean;
}

export const ApiPostDoc = (
  createDto?: Type<unknown>,
  responseDto?: Type<unknown>,
  options: ApiPostDocOptions = {},
) => {
  const {
    summary = 'Crear registro',
    description = 'Crear un nuevo registro',
    withUserHeader = false,
  } = options;

  const decorators: MethodDecorator[] = [
    ApiOperation({ summary, description }),
    ApiBadRequestResponse({
      status: 400,
      description: 'Datos inválidos enviados en la solicitud',
    }),
    ApiUnauthorizedResponse({
      status: 401,
      description: 'No autorizado',
    }),
    ApiConflictResponse({
      status: 409,
      description: 'El registro ya existe',
    }),
    ApiInternalServerErrorResponse({
      status: 500,
      description: 'Error interno del servidor',
    }),
  ];

  if (withUserHeader) {
    decorators.push(API_USER_ID_HEADER);
  }

  if (createDto) {
    decorators.push(
      apiJsonRequestBody(createDto, 'Datos del registro a crear'),
    );
  }

  if (responseDto) {
    decorators.push(
      ApiCreatedResponse({
        status: 201,
        description: 'Registro creado correctamente',
        type: responseDto,
      }),
    );
  } else {
    decorators.push(
      ApiCreatedResponse({
        status: 201,
        description: 'Registro creado correctamente',
      }),
    );
  }

  return applyDecorators(...decorators);
};
