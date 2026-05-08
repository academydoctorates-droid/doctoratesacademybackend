import { Url } from 'url';
export class CreateTestimonialDto {
  name: string;
  message: string;
  image: {
    originalname: string;
    filename: string;
    path: string;
  };
  designation: string;
}
