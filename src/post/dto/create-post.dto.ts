export interface submittedOpinion {
  userId: string;
  submitted_by: string;
  opinion: string;
}

export class CreatePostDto {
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
