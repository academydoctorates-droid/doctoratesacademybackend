export interface imagesObj {
  originalname: string;
  filename: string;
  path: string;
}

export class CreateActivityDto {
  title: string;
  description: string;
  images: Array<imagesObj>;
}
