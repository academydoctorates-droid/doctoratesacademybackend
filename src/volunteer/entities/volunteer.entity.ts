
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';


@Schema({
    timestamps: true,
  })
export class Volunteer {
    @Prop()
    title: string;
  
    @Prop({
      type: Object, // Specify the type as Object for the image field
      // required: true, // Adjust this based on your requirements
    })
    profileImage: {
      originalname: string;
      filename: string;
      path: string;
    };
  
    @Prop()
    member_id: string;
  
    @Prop()
    firstName: string;
  
    @Prop()
    middleName: string;
  
    @Prop()
    lastName: string;
  
    @Prop()
    familyName: string;


    @Prop()
    designation: string;

    @Prop()
    affilation: string;

    @Prop()
    otherSupport: string;
  
    @Prop()
    address: string;
  
    @Prop()
    address_corresponding: string;

    @Prop()
    Official_email:string;

    @Prop()
    password: string;  
  
    @Prop()
    volunteerSupport: string;
  
    @Prop()
    Personal_email: string;
  
    @Prop()
    Contact_phone: string;
  
    @Prop()
    WhatsappNo: string;
  
  
    @Prop()
    DateofBirth: string;
  
    @Prop()
    city: string;
  
    @Prop()
    Country: string;
  
    @Prop()
    qualification: string;
  
    @Prop()
    Institution: string;

    @Prop({
      type: Object, // Specify the type as Object for the image field
      // required: true, // Adjust this based on your requirements
    })
    biodata: {
      originalname: string;
      filename: string;
      path: string;
    };
  
    @Prop()
    termsAccepted: boolean;
}

export const VolunteerSchema = SchemaFactory.createForClass(Volunteer);

