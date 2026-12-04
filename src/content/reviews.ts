type ReviewSource = {
  name: 'Trustpilot' | 'Google';
  url: string;
  rating?: string;
  checkedOn?: string;
};

type Testimonial = { quote: string; attribution: string; context: 'Participant' | 'Business client' };

type VideoTestimonial = {
  title: string;
  src: string;
  captionsSrc: string;
  transcriptUrl: string;
};

type ApprovedReviews = {
  sources: ReviewSource[];
  testimonials: Testimonial[];
  videos: VideoTestimonial[];
};

// Populate only with approved endorsements and official profile URLs.
export const approvedReviews: ApprovedReviews = { sources: [], testimonials: [], videos: [] };

// Interior review links are independent of the homepage review settings.
export const trustpilotProfile = 'https://www.trustpilot.com/review/techascendconsulting.com';
export const reviewsPath = '/reviews';
export const reviewsPreviewPath = '/reviews/homepage-preview';
