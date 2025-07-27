import { Module } from '@nestjs/common';
import { InitUseCase } from './init.use-case';

@Module({
  providers: [InitUseCase],
  exports: [InitUseCase],
})
export class InitUseCaseModule {}
