import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
@Schema({
  timestamps: true,
})
export class EventForm {
  @Prop()
  firstName: string;

  @Prop()
  middleName: string;

  @Prop()
  familyName: string;

  @Prop()
  designation: string;

  @Prop()
  institute: string;

  @Prop()
  address: string;

  @Prop()
  email: string;

  @Prop()
  phone: number;

  @Prop()
  eventId: string;

  @Prop({
    required: false,
  })
  modeOfParticipation?: string;

  @Prop({
    type: Object,
    required: false,
  })
  abstract?: {
    originalname?: string;
    filename?: string;
    path?: string;
  };

  @Prop({
    required: false,
  })
  accommodationNeeded?: string;

  @Prop({
    required: false,
  })
  travelGrantNeeded?: string;

  @Prop({
    required: false,
  })
  paymentOfRegistrationFee?: string;

  @Prop({
    required: false,
  })
  ecertificate?: string;

}

export const EventFormSchema = SchemaFactory.createForClass(EventForm);
