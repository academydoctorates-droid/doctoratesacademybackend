import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { imagesObj } from '../dto/create-activity.dto';

@Schema({
  timestamps: true,
})
export class Activity extends Document {
  @Prop()
  title: string;

  @Prop()
  description: string;

  @Prop({ type: Array })
  images: Array<imagesObj>;
}

export const ActivitySchema = SchemaFactory.createForClass(Activity);
