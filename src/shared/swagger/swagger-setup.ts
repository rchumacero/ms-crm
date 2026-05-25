import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule, SwaggerDocumentOptions } from '@nestjs/swagger';

const swaggerDocumentOptions: SwaggerDocumentOptions = {
  deepScanRoutes: true,
  operationIdFactory: (controllerKey: string, methodKey: string) =>
    `${controllerKey}_${methodKey}`,
};

export function setupSwagger(app: INestApplication, apiPrefix: string): void {
  const config = new DocumentBuilder()
    .setTitle('KP MS CRM API')
    .setDescription(
      'API CRM — Los esquemas de request/response se generan desde los DTOs (class-validator). ' +
        'Los recursos CRUD documentan body (create/update) y respuestas tipadas.',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Token JWT',
      },
      'bearer',
    )
    .addGlobalParameters({
      name: 'X-Vendor-Id',
      in: 'header',
      required: false,
      description: 'Identificador del vendedor (requerido en algunos endpoints, ej. dashboard)',
    })
    .addGlobalParameters({
      name: 'x-user-id',
      in: 'header',
      required: false,
      description: 'Usuario que realiza la operación (auditoría)',
    })
    .build();

  const document = SwaggerModule.createDocument(app, config, swaggerDocumentOptions);
  SwaggerModule.setup(`${apiPrefix}/docs`, app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'list',
      filter: true,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
    },
  });
}
