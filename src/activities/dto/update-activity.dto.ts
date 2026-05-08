import { PartialType } from '@nestjs/swagger';
import { CreateActivityDto, imagesObj } from './create-activity.dto';

export class UpdateActivityDto extends PartialType(CreateActivityDto) {
  title: string;
  description: string;
  images: Array<imagesObj>;
}
