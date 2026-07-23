import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { CrmModule } from './crm.module';
import { TimezoneMiddleware } from './infrastructure/middlewares/timezone.middleware';
import { TimezoneInterceptor } from './infrastructure/interceptors/timezone.interceptor';

@Module({
  imports: [CrmModule],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: TimezoneInterceptor,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TimezoneMiddleware).forRoutes('*');
  }
}








