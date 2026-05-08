import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
// import { Url } from 'url';

@Schema({
  timestamps: true,
})
export class Testimonial extends Document {
  @Prop()
  name: string;

  @Prop()
  message: string;

  @Prop()
  designation: string;

  @Prop({
    type: Object, // Specify the type as Object for the image field
    required: true, // Adjust this based on your requirements
  })
  image: {
    originalname: string;
    filename: string;
    path: string;
  };
}

export const TestimonialSchema = SchemaFactory.createForClass(Testimonial);
