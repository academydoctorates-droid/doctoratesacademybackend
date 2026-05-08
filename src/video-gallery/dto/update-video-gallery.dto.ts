import { PartialType } from '@nestjs/swagger';
import { CreateVideoGalleryDto } from './create-video-gallery.dto';

export class UpdateVideoGalleryDto extends PartialType(CreateVideoGalleryDto) {
  title: string;
  description: string;
  videoURL: string;
}
