// src/payments/entities/payment.entity.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PaymentDocument = Payment & Document;

@Schema()
export class Payment {
  @Prop({ required: true })
  id: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  currency: string;

  @Prop({ required: true })
  receipt: string;

  @Prop({ required: true })
  status: string;

  @Prop()
  name?: string;

  @Prop()
  email?: string;

  @Prop()
  contact: number;
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
