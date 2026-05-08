import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
// import { Url } from 'url';

@Schema({
  timestamps: true,
})
export class Member extends Document {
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
  address: string;

  @Prop()
  address_corresponding: string;

  @Prop()
  membershipType: string;

  @Prop()
  Official_email: string;

  @Prop()
  password: string;

  @Prop()
  Personal_email: string;

  @Prop()
  Contact_phone: string;

  @Prop()
  WhatsappNo: string;

  @Prop()
  Contact_residence: string;

  @Prop()
  twitter: string;

  @Prop()
  DateofBirth: string;

  @Prop()
  city: string;

  @Prop()
  Country: string;

  @Prop()
  qualification: string;

  @Prop()
  Yearofcompletion: string;

  @Prop()
  Institution: string;

  @Prop()
  BroadSpecializations: string;

  @Prop()
  SpecificSpecialization: string;

  @Prop()
  research_keyword: string;

  @Prop()
  MemberofSocieties: string;

  @Prop()
  Publications: string;

  @Prop()
  Books: string;

  @Prop()
  Patents: string;

  @Prop()
  Technology_Transferred: string;

  @Prop()
  Awards: string;

  @Prop()
  NameOfSpouse: string;

  @Prop()
  number_of_children: string;

  @Prop()
  children: string;

  @Prop()
  UniqueNationalId: string;

  @Prop()
  supervised_phds: string;

  @Prop()
  noOfPhdSupervised: string;

  @Prop()
  stillSupervised: string;

  @Prop()
  lookForPhd: string;

  @Prop()
  advertiseFellowship: string;

  
  @Prop()
  teachingExperience: string;

  
  @Prop()
  researchExperience: string;

  
  @Prop()
  adminExperienece: string;

  
  @Prop()
  corporateExperience: string;

  
  @Prop()
  availableForConsultancy: string;

  
  @Prop()
  wishTojoin:string



 

  @Prop({
    type: Object, // Specify the type as Object for the image field
    // required: true, // Adjust this based on your requirements
  })
  curriculum_vitae: {
    originalname: string;
    filename: string;
    path: string;
  };

  @Prop()
  termsAccepted: boolean;
}

// export class Member extends Document {
//   @Prop()
//   name: string;

//   @Prop()
//   location: string;

//   @Prop()
//   designation: string;

//   @Prop({
//     type: Object, // Specify the type as Object for the image field
//     // required: true, // Adjust this based on your requirements
//   })
//   image: {
//     originalname: string;
//     filename: string;
//     path: string;
//   };
// }

export const MemberSchema = SchemaFactory.createForClass(Member);
