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

// Editorial summaries of individual public accounts, in our own words.
export const learnerAccounts = [
  { reviewer: 'Kelechi Olekanma', rating: 5, heading: 'Practical examples to draw on in interviews', summary: 'Kelechi valued learning and shadowing together, and felt this gave them practical experience to discuss in an interview rather than relying on remembered theory.' },
  { reviewer: 'Alex', rating: 5, heading: 'Clearer expectations for the first day', summary: 'After finding earlier training too theoretical, Alex valued the workplace preparation and shadowing, along with support for interviews and CV preparation.' },
  { reviewer: 'S. Black.', rating: 5, heading: 'More confidence applying for BA roles', summary: 'Initially unsure whether another course would offer enough practical depth, this learner found the taster and simulated workplace convincing. They felt better prepared to apply for roles and participate in stakeholder meetings.' },
  { reviewer: 'AYOBAMI REBECCA IBUKUNOLU AD', rating: 4, heading: 'Understanding the expectations of a BA', summary: 'This reviewer highlighted the combination of theory and practical sessions, which helped them understand what is expected of a business analyst at work.' },
  { reviewer: 'Sam', rating: 5, heading: 'A project that felt like work', summary: 'Sam found the classes insightful and said the hands-on project felt like working in an organisation. They recommended the training to people considering a career transition.' },
  { reviewer: 'S Abdul', rating: 5, heading: 'A clearer view of the day-to-day role', summary: 'This reviewer found the hands-on exercises helped them understand what a business analyst actually does each day. They also valued the coach’s personal interest in their progress.' },
  { reviewer: 'Rachael Essumai', rating: 5, heading: 'Patient teaching and mentorship', summary: 'Rachael emphasised the coach’s patience and ongoing support, describing the mentoring as an important part of the learning experience.' },
  { reviewer: 'SEGUN LAWAL', rating: 5, heading: 'Seeing how analysis fits across a project', summary: 'Segun highlighted the project shadowing and guidance from experienced trainers, particularly for understanding how analysts manage challenges across a project.' },
  { reviewer: 'Pedzisai Mavhurere', rating: 5, heading: 'More confidence investigating business problems', summary: 'Pedzisai valued realistic scenarios and practical applications of BA techniques. They described feeling more confident approaching problems and working towards solutions.' },
  { reviewer: 'Belinda Ikunnah', rating: 5, heading: 'Taking ownership of learning', summary: 'Belinda appreciated the practical guidance and the emphasis on taking responsibility for her own development. She reported a stronger understanding of business analysis.' },
  { reviewer: 'Nneji Durugo', rating: 5, heading: 'Bridging knowledge and practice', summary: 'Nneji described the training as addressing gaps new analysts can face as they move from theory to work, and felt better prepared before finishing the programme.' },
  { reviewer: 'Faith', rating: 5, heading: 'Structured training and approachable support', summary: 'Faith described the training as organised and structured, and found the tutor supportive, approachable and flexible.' },
];
