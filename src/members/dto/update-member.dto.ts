import { PartialType } from '@nestjs/swagger';
import { CreateMemberDto } from './create-member.dto';

export class UpdateMemberDto {
  title: string;
  profileImage: {
    originalname: string;
    filename: string;
    path: string;
  };
  member_id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  familyName: string;
  designation: string;
  address: string;
  address_corresponding: string;
  membershipType: string;
  Official_email: string;
  password: string;
  Personal_email: string;
  Contact_phone: string;
  WhatsappNo: string;
  Contact_residence: string;
  twitter: string;
  DateofBirth: string;
  city: string;
  Country: string;
  qualification: string;
  Yearofcompletion: string;
  Institution: string;
  BroadSpecializations: string;
  SpecificSpecialization: string;
  research_keyword: string;
  MemberofSocieties: string;
  Publications: string;
  Books: string;
  Patents: string;
  Technology_Transferred: string;
  Awards: string;
  NameOfSpouse: string;
  number_of_children: string;
  children: string;
  UniqueNationalId: string;
  supervised_phds: string;
  noOfPhdSupervised: string;
  stillSupervised: string;
  lookForPhd: string;
  advertiseFellowship: string;
  curriculum_vitae: {
    originalname: string;
    filename: string;
    path: string;
  };
  termsAccepted: boolean;

  teachingExperience:number;
  researchExperience:number;
  adminExperienece:string;
  corporateExperience:string;
}
