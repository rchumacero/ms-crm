import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { APP_GUARD, APP_INTERCEPTOR } from "@nestjs/core";
import { CrmModule } from "./crm.module";
import { TimezoneMiddleware } from "./infrastructure/middlewares/timezone.middleware";
import { TimezoneInterceptor } from "./infrastructure/interceptors/timezone.interceptor";
import { AuthGuard } from "./infrastructure/guards/auth.guard";

@Module({
  imports: [CrmModule],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: TimezoneInterceptor,
    },
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TimezoneMiddleware).forRoutes("*");
  }
}
