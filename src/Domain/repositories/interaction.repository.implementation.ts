import { InjectModel } from '@nestjs/mongoose';
import { IRepository } from '.';
import { Interaction, IInteraction } from '../entities';
import { Model, FilterQuery, UpdateQuery } from 'mongoose';
import { ObjectId } from 'mongodb';

export class InteractionRepositoryImplementation
  implements IRepository<IInteraction>
{
  constructor(
    @InjectModel(Interaction.name)
    private readonly interactionModel: Model<Interaction>,
  ) {}

  async findAll(): Promise<IInteraction[]> {
    return await this.interactionModel.find().lean().exec();
  }

  async findById(id: ObjectId): Promise<IInteraction> {
    return await this.interactionModel.findById(id).lean().exec();
  }

  async findOne(filter: FilterQuery<IInteraction>): Promise<IInteraction> {
    return await this.interactionModel.findOne(filter).lean().exec();
  }

  async create(partialInteraction: Partial<IInteraction>): Promise<void> {
    const createdInteraction = new this.interactionModel(partialInteraction);
    await createdInteraction.save();
  }

  async update(id: ObjectId, update: UpdateQuery<IInteraction>): Promise<void> {
    await this.interactionModel.findByIdAndUpdate(id, update);
  }

  async findOneAndUpdate(
    filter: FilterQuery<IInteraction>,
    update: UpdateQuery<IInteraction>,
  ): Promise<void> {
    await this.interactionModel.findOneAndUpdate(filter, update);
  }

  async delete(id: ObjectId): Promise<void> {
    await this.interactionModel.findByIdAndDelete(id);
  }
}
