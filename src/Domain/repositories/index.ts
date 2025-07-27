import { FilterQuery, UpdateQuery } from 'mongoose';
import { ObjectId } from 'mongodb';

export interface IRepository<T> {
  findAll(): Promise<T[]>;
  findById(id: ObjectId): Promise<T>;
  findOne(filter: FilterQuery<T>): Promise<T>;
  create(entity: T): Promise<void>;
  update(id: ObjectId, update: UpdateQuery<T>): Promise<void>;
  findOneAndUpdate(
    filter: FilterQuery<T>,
    update: UpdateQuery<T>,
  ): Promise<void>;
  delete(id: ObjectId): Promise<void>;
}

export { RepositoryModule } from './repository.module';
export { InteractionRepositoryImplementation } from './interaction.repository.implementation';
