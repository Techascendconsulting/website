import type { BusinessCategory } from './businessEnquiries';
import type { VolunteerProject } from './volunteerProgramme';

export type EnquiryJourney = 'business' | 'professional';

const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id'] as const;
type CampaignAttribution = Partial<Record<typeof campaignKeys[number], string>>;

export type EnquiryAttribution = {
  landingPath: string;
  campaign: CampaignAttribution;
};

export type ProfessionalAnswers = {
  phoneCountry: string;
  phone: string;
  employmentStatus: string;
  biggestChallenge: string;
  previousTraining: string;
  financialReadiness: string;
  decisionReadiness: string;
};

export type Enquiry = {
  name: string;
  email: string;
  interest?: string;
  marketingConsent: boolean;
  privacyNoticeVersion: string;
  attribution: EnquiryAttribution;
} & (
  | { journey: 'business'; organisation: string; requirement: string; industry?: string; volunteerProject?: VolunteerProject; categories: BusinessCategory[]; companySize: string; phone?: string; businessAnswers: Record<string, string> }
  | ({ journey: 'professional'; context?: 'career-transition' } & ProfessionalAnswers)
);

type SubmissionResult =
  | { accepted: true }
  | { accepted: false };

type EnquiryProvider = {
  privacyNoticeUrl: string;
  privacyNoticeVersion: string;
  submit: (enquiry: Enquiry) => Promise<SubmissionResult>;
};

// Each journey can be connected independently once an approved provider and notice exist.
export const enquiryProviders: Partial<Record<EnquiryJourney, EnquiryProvider>> = {};

export function readEnquiryAttribution(location: Pick<Location, 'pathname' | 'search'>): EnquiryAttribution {
  const params = new URLSearchParams(location.search);
  const campaign: CampaignAttribution = {};
  for (const key of campaignKeys) {
    const value = params.get(key)?.trim();
    if (value) campaign[key] = value.slice(0, 150);
  }
  return { landingPath: location.pathname, campaign };
}
