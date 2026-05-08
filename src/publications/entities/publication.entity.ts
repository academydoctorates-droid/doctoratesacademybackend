
// export class Publication {}


import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  timestamps: true,
})
export class Publication extends Document {
  @Prop()
  heading: string;

  @Prop()
  short_description: string;

  @Prop({
    type: Object, 
  })
  thumbnail_image: {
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


  @Prop({
    type: Object, // Specify the type as Object for the image field
    // required: true, // Adjust this based on your requirements
  })
  file: {
    originalname: string;
    filename: string;
    path: string;
  };


  
}

export const PublicationSchema = SchemaFactory.createForClass(Publication);

