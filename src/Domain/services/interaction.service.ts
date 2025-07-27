import { HttpStatus, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InteractionRepositoryImplementation } from '../repositories';
import { IInteraction } from '../entities';

@Injectable()
export class InteractionService {
  constructor(
    private readonly interactionRepository: InteractionRepositoryImplementation,
  ) {}

  public async createOrUpdate(clientIp: string, userAgent: string): Promise<void> {
    const clientExists: IInteraction | undefined =
      await this.interactionRepository.findOne({ clientIp });

    const timestamp: string = this.generateTimestamp();

    if (clientExists) {
      const timestampRecord = clientExists.timestamp;

      if (timestampRecord.length < 10) {
        await this.interactionRepository.update(clientExists._id, {
          $push: {
            timestamp,
          },
        });
      } else {
        timestampRecord.push(timestamp);
        const timestampRecordLastTen = timestampRecord.slice(-10);
        await this.interactionRepository.update(clientExists._id, {
          timestamp: timestampRecordLastTen,
        });
      }
    } else {
      await this.interactionRepository.create({
        clientIp,
        timestamp: [timestamp],
      });
    }
  }

  public async saveSubmissionData(
    clientIp: string,
    name: string,
    email: string,
    message: string,
  ): Promise<void> {
    const timestamp: string = this.generateTimestamp();

    const interactionToUpdate: IInteraction =
      await this.interactionRepository.findOne({ clientIp });

    if (interactionToUpdate.hasSubmitted) {
      await this.interactionRepository.update(interactionToUpdate._id, {
        $push: {
          timestamp,
          name,
          email,
          message,
        },
      });
    }
    await this.interactionRepository.findOneAndUpdate(
      { clientIp },
      {
        $push: {
          timestamp: timestamp,
          submittedAt: timestamp,
        },
        name,
        email,
        message,
        hasSubmitted: true,
      },
    );
  }

  private generateTimestamp(): string {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${year}/${month}/${day}-${hours}:${minutes}:${seconds}`;
  }
}
