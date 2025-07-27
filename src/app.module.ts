import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MailerController, InitController } from './Infrastructure/controllers';
import { MailerUseCase, InitUseCase } from './Aplication/use-cases';
import {
  GetRequestDataMiddleware,
  LoggerMiddleware,
} from './Infrastructure/middleware';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { DatabaseModule } from './Infrastructure/database';
import { RepositoryModule } from './Domain/repositories';
import { InteractionService } from './Domain/services';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60,
        limit: 10,
      },
    ]),
    DatabaseModule,
    RepositoryModule,
  ],
  controllers: [InitController, MailerController],
  providers: [
    InitUseCase,
    MailerUseCase,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    InteractionService,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
    consumer.apply(GetRequestDataMiddleware).forRoutes('*');
  }
}
