import { Type } from '@nestjs/common';
import { IntersectionType, PartialType } from '@nestjs/swagger';

import { CrudIdDto } from '../crud-id.dto';

const METADATA_FACTORY = '_OPENAPI_METADATA_FACTORY';

export interface CrudSwaggerDtoConfig {
  create: Type<object>;
  update: Type<object>;
  response?: Type<object>;
}

export function buildCrudResponseDto(create: Type<object>): Type<object> {
  class GeneratedResponseDto extends IntersectionType(create, CrudIdDto) {}
  Object.defineProperty(GeneratedResponseDto, 'name', {
    value: `${create.name}Response`,
  });
  return GeneratedResponseDto;
}

export function resolveCrudUpdateDto(
  create: Type<object>,
  update: Type<object>,
): Type<object> {
  const factory = (update as { [METADATA_FACTORY]?: () => Record<string, unknown> })[
    METADATA_FACTORY
  ];
  if (factory && Object.keys(factory()).length === 0) {
    class PartialUpdateDto extends PartialType(create) {}
    Object.defineProperty(PartialUpdateDto, 'name', {
      value: `${create.name}PartialUpdate`,
    });
    return PartialUpdateDto;
  }
  return update;
}

export function resolveCrudResponseDto(
  dtos: CrudSwaggerDtoConfig,
): Type<object> {
  return dtos.response ?? buildCrudResponseDto(dtos.create);
}

export function resolveCrudSwaggerDtos(
  dtos: CrudSwaggerDtoConfig,
): { create: Type<object>; update: Type<object>; response: Type<object> } {
  return {
    create: dtos.create,
    update: resolveCrudUpdateDto(dtos.create, dtos.update),
    response: resolveCrudResponseDto(dtos),
  };
}
