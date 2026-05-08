export class CreateEventFormDto {
  firstName: string;
  middleName: string;
  familyName: string;
  designation: string;
  institute: string;
  address: string;
  email: string;
  phone: number;
  eventId: string;
  modeOfParticipation?: string;
  abstract?: {
    originalname?: string;
    filename?: string;
    path?: string;
  };
  accommodationNeeded?: string;
  paymentOfRegistrationFee?: string;
  travelGrantNeeded?: string;
  ecertificate?: string;
}
