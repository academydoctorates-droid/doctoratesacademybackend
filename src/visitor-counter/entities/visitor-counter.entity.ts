// src/visitor/interfaces/visitor-count.interface.ts
// export interface VisitorCount {
//   count: number;
// }

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  timestamps: true,
})
export class VisitorCounter extends Document {
  @Prop()
  count: number;
}

export const VisitorCountSchema = SchemaFactory.createForClass(VisitorCounter);
