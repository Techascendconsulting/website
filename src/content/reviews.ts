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

// The homepage uses approvedReviews above. Interior reviews use the public profile and
// editorial themes independently so changes here cannot activate the homepage section.
export const trustpilotProfile = 'https://www.trustpilot.com/review/techascendconsulting.com';
export const reviewsPath = '/reviews';
export const reviewsPreviewPath = '/reviews/homepage-preview';

export const learnerThemes = [
  {
    id: 'practical-training',
    title: 'Putting theory to work',
    detail: 'Learners describe hands-on scenarios and simulated project work that helped them understand the day-to-day responsibilities of a business analyst. Some compared this practical focus with earlier training that concentrated on theory.',
    question: 'What does business analysis look like in practice?',
  },
  {
    id: 'shadowing',
    title: 'Learning by observing an analyst',
    detail: 'Reviewers describe shadowing as part of the learning experience. They highlight the value of seeing how an analyst approaches their work alongside practising business analysis themselves.',
    question: 'How does shadowing fit alongside practical work?',
  },
  {
    id: 'mentorship',
    title: 'Guidance while learning independently',
    detail: 'Learners repeatedly mention clear explanations, patience and accessible coaching. Some also describe taking ownership of their learning and applying what they were taught.',
    question: 'What support do learners describe?',
  },
  {
    id: 'confidence',
    title: 'Preparing to discuss the work in interviews',
    detail: 'Some reviews describe greater confidence in explaining business analysis decisions, engaging with stakeholders and applying for BA roles. These are individual accounts of preparation and confidence.',
    question: 'How did learners feel about their next steps?',
  },
] as const;

export type LearnerThemeId = typeof learnerThemes[number]['id'];
