import { PartialType } from '@nestjs/swagger';
import { CreatePostDto } from './create-post.dto';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  heading: string;
  description: string;
  short_description: string;
  thumbnail_image: {
    originalname: string;
    filename: string;
    path: string;
  };
  featured_image: {
    originalname: string;
    filename: string;
    path: string;
  };
  type: string;
  start_event_date: string;
  end_event_date: string;
  polls: string;
}
