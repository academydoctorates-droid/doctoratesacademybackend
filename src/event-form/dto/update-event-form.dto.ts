import { PartialType } from '@nestjs/swagger';
import { CreateEventFormDto } from './create-event-form.dto';

export class UpdateEventFormDto extends PartialType(CreateEventFormDto) {
  abstract: { originalname: string; filename: string; path: string; };
}
