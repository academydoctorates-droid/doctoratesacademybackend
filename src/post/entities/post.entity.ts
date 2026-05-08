import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { submittedOpinion } from '../dto/create-post.dto';

@Schema({
  timestamps: true,
})
export class Post extends Document {
  @Prop()
  heading: string;

  @Prop()
  description: string;

  @Prop()
  short_description: string;

  @Prop({
    type: Object, // Specify the type as Object for the image field
    // required: true, // Adjust this based on your requirements
  })
  thumbnail_image: {
    originalname: string;
    filename: string;
    path: string;
  };
  @Prop({
    type: Object, // Specify the type as Object for the image field
    // required: true, // Adjust this based on your requirements
  })
  featured_image: {
    originalname: string;
    filename: string;
    path: string;
  };

  @Prop({
    type: Object,
  })
  type: {
    val: number;
    name: string;
  };

  @Prop()
  start_event_date: string;

  @Prop()
  end_event_date: string;

  @Prop({
    type: Object, // Specify the type as Object for the image field
    // required: true, // Adjust this based on your requirements
  })
  polls: {
    question: string;
    options: Array<string>;
    expire_on: string;
    votes: object;
  };

  @Prop()
  opinions: Array<object>;
}

export const PostSchema = SchemaFactory.createForClass(Post);
