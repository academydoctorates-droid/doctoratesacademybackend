export class CreateImageGallaryDto {
  name: string;
  image: {
    originalname: string;
    filename: string;
    path: string;
  };
}
