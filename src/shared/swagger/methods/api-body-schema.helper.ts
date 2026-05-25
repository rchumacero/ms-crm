import { applyDecorators, Type } from '@nestjs/common';
import { ApiBody, ApiConsumes, getSchemaPath } from '@nestjs/swagger';


export function apiJsonRequestBody(
  dto: Type<unknown>,
  description?: string,
): MethodDecorator {
  return applyDecorators(
    ApiConsumes('application/json'),
    ApiBody({
      required: true,
      description,
      schema: {
        $ref: getSchemaPath(dto),
      },
    }),
  );
}
