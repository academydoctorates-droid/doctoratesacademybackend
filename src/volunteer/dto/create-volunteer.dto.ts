export class CreateVolunteerDto {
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
    designation:string;
    affilation:string;
    address: string;
    otherSupport:string;
    Official_email:string;
    address_corresponding: string;
    volunteerSupport: string;
    Personal_email: string;
    Contact_phone: string;
    WhatsappNo: string;
    DateofBirth: string;
    city: string;
    Country: string;
    qualification: string;
    termsAccepted: boolean;
    password: string;
    biodata: {
      originalname: string;
      filename: string;
      path: string;
    };
}
