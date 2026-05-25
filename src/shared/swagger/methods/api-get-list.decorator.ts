import { applyDecorators, Type } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiUnauthorizedResponse,
  getSchemaPath,
} from '@nestjs/swagger';

export type ApiGetListFormat = 'oneOf' | 'paginated' | 'array';

export interface ApiGetListDocOptions {
  summary?: string;
  description?: string;
  listFormat?: ApiGetListFormat;
  withFilter?: boolean;
  withPersonId?: boolean;
}

function buildListSchema(
  responseDto: Type<unknown>,
  listFormat: ApiGetListFormat,
) {
  const itemRef = { $ref: getSchemaPath(responseDto) };

  if (listFormat === 'array') {
    return {
      type: 'array' as const,
      items: itemRef,
    };
  }

  if (listFormat === 'paginated') {
    return {
      type: 'object' as const,
      properties: {
        data: { type: 'array' as const, items: itemRef },
        total: { type: 'number' as const, example: 100 },
      },
    };
  }

  return {
    oneOf: [
      { type: 'array' as const, items: itemRef },
      {
        type: 'object' as const,
        required: ['data', 'total'],
        properties: {
          data: { type: 'array' as const, items: itemRef },
          total: { type: 'number' as const, example: 100 },
        },
      },
    ],
  };
}

export const ApiGetListDoc = (
  responseDto: Type<unknown>,
  options: ApiGetListDocOptions = {},
) => {
  const {
    summary = 'Listar registros',
    description = 'Lista de registros o resultado paginado { data, total }',
    listFormat = 'oneOf',
    withFilter = false,
    withPersonId = false,
  } = options;

  const decorators: MethodDecorator[] = [
    ApiOperation({ summary, description }),
    ApiQuery({
      name: 'page',
      required: false,
      example: 1,
      description: 'Número de página',
    }),
    ApiQuery({
      name: 'size',
      required: false,
      example: 10,
      description: 'Cantidad de registros por página',
    }),
    ApiUnauthorizedResponse({
      description: 'No autorizado',
      status: 401,
    }),
    ApiBadRequestResponse({
      description: 'Parámetros inválidos',
      status: 400,
    }),
    ApiInternalServerErrorResponse({
      description: 'Error interno del servidor',
      status: 500,
    }),
    ApiOkResponse({
      status: 200,
      description,
      schema: buildListSchema(responseDto, listFormat),
    }),
  ];

  if (withPersonId) {
    decorators.splice(
      1,
      0,
      ApiQuery({
        name: 'personId',
        required: false,
        description: 'Filtrar por persona',
      }),
    );
  }

  if (withFilter) {
    decorators.push(
      ApiQuery({
        name: 'filter',
        required: false,
        description: 'Texto para filtrar registros',
      }),
    );
  }

  return applyDecorators(...decorators);
};
