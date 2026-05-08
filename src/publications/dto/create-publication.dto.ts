export class CreatePublicationDto {

    heading: string;
    short_description: string;
    thumbnail_image: {
        originalname: string;
        filename: string;
        path: string;
      };
      type: string;

      file: {
        originalname: string;
        filename: string;
        path: string;
      };

      
}
