import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

const emailRegex: RegExp = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
const validateEmail = (email: string | null) => {
  if (email === null) return true;
  return emailRegex.test(email);
};

export type InteractionDocument = Interaction & Document;

@Schema({ timestamps: false, versionKey: false })
export class Interaction {
  @Prop({ type: String, required: true, unique: true })
  clientIp: string;

  @Prop({ type: Array, required: true })
  timestamp: string[];

  @Prop({ type: Boolean, default: false })
  hasSubmitted: boolean;

  @Prop({ type: Array, default: null })
  submittedAt: string[];

  @Prop({ type: String, maxlength: 30, default: null })
  name: string | null;

  @Prop({
    type: String,
    maxLength: 30,
    validate: {
      validator: validateEmail,
      message: 'Provided email is invalid.',
    },
    default: null,
  })
  email: string | null;

  @Prop({ type: String, maxlength: 200, default: null })
  message: string | null;
}

export const InteractionSchema = SchemaFactory.createForClass(Interaction);
