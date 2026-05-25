import { Delete, Get, Patch, Post, Put } from '@nestjs/common';
import { ROUTE_ARGS_METADATA } from '@nestjs/common/constants';

import { CrudController } from '@presentation/controllers/crud.controller';

export const CRUD_METHODS = [
  'findAll',
  'findOne',
  'create',
  'update',
  'updatePut',
  'delete',
] as const;

export type CrudMethodName = (typeof CRUD_METHODS)[number];

export const CRUD_ROUTE_DECORATORS: Record<CrudMethodName, MethodDecorator[]> = {
  findAll: [Get()],
  findOne: [Get(':id')],
  create: [Post()],
  update: [Patch(':id')],
  updatePut: [Put(':id')],
  delete: [Delete(':id')],
};


export function copyPrototypeMethodMetadata(
  source: object,
  target: object,
  method: string,
): void {
  const keys = Reflect.getMetadataKeys(source, method) ?? [];
  for (const key of keys) {
    if (key === ROUTE_ARGS_METADATA) {
      continue;
    }
    Reflect.defineMetadata(
      key,
      Reflect.getMetadata(key, source, method),
      target,
      method,
    );
  }
}

export function copyRouteArgsMetadata(
  sourceClass: Function,
  targetClass: Function,
  method: string,
): void {
  const routeArgs = Reflect.getMetadata(ROUTE_ARGS_METADATA, sourceClass, method);
  if (routeArgs) {
    Reflect.defineMetadata(ROUTE_ARGS_METADATA, routeArgs, targetClass, method);
  }
}

export function applyMethodDecorators(
  target: object,
  propertyKey: string,
  decorators: MethodDecorator[],
): void {
  let descriptor = Object.getOwnPropertyDescriptor(target, propertyKey);

  if (!descriptor) {
    descriptor = {
      writable: true,
      enumerable: false,
      configurable: true,
      value: function () {
        /* se reemplaza al heredar */
      },
    };
  }

  for (const decorator of decorators) {
    const result = decorator(target, propertyKey, descriptor);
    if (result) {
      descriptor = result;
    }
  }
  Object.defineProperty(target, propertyKey, descriptor);
}


export function inheritCrudMethod(
  controllerClass: Function,
  prototype: object,
  method: CrudMethodName,
): void {
  if (Object.prototype.hasOwnProperty.call(prototype, method)) {
    return;
  }

  const parentProto = CrudController.prototype as unknown as Record<
    string,
    Function
  >;
  const parentFn = parentProto[method];
  if (typeof parentFn !== 'function') {
    return;
  }

  const fn = function (this: unknown, ...args: unknown[]) {
    return parentFn.apply(this, args);
  };
  Object.defineProperty(fn, 'name', { value: method });

  Object.defineProperty(prototype, method, {
    value: fn,
    writable: true,
    configurable: true,
  });

  copyPrototypeMethodMetadata(CrudController.prototype, prototype, method);
  copyRouteArgsMetadata(CrudController, controllerClass, method);
}
