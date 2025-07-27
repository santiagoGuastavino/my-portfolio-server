import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Interaction, InteractionSchema } from '../entities';
import { InteractionRepositoryImplementation } from './interaction.repository.implementation';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Interaction.name, schema: InteractionSchema },
    ]),
  ],
  providers: [
    {
      provide: InteractionRepositoryImplementation,
      useClass: InteractionRepositoryImplementation,
    },
  ],
  exports: [InteractionRepositoryImplementation],
})
export class RepositoryModule {}
