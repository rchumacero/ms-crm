import "reflect-metadata";
process.env.TZ = "UTC";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: true,
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  const apiPrefix = process.env.API_PREFIX || "api";
  const port = Number(process.env.APP_INTERNAL_PORT || 3000);
  app.setGlobalPrefix(apiPrefix);
  await app.listen(port);
  console.log(`🚀 CRM Backend is running on: http://localhost:${port}/${apiPrefix}`);
}

bootstrap();
