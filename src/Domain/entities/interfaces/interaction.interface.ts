import { ObjectId } from 'mongodb';

export interface IInteraction {
  _id: ObjectId;
  clientIp: string;
  timestamp: string[];
  hasSubmitted: boolean;
  submittedAt: string[] | null;
  name: string | null;
  email: string | null;
  message: string | null;
}
