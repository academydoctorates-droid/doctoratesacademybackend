import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  timestamps: true,
})
export class VideoGallery extends Document {
  @Prop()
  title: string;

  @Prop()
  description: string;

  @Prop()
  videoURL: string;
}

export const VideoGallerySchema = SchemaFactory.createForClass(VideoGallery);
