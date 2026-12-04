export const volunteerProgrammeName = 'Business Analysis Volunteer Programme';
export const volunteerProgrammeSlug = 'business-analysis-volunteer-programme';
export const volunteerProgrammePath = '/' + volunteerProgrammeSlug;
export const volunteerEnquiryPath = '/contact?interest=' + volunteerProgrammeSlug;

export const projectFields = [
  { name: 'industry', label: 'Industry', options: [] },
  { name: 'companySize', label: 'Company size', options: ['1–9', '10–49', '50–249', '250 or more'] },
  { name: 'phone', label: 'Contact phone number', options: [] },
  { name: 'support', label: 'Type of business analysis support required', options: [] },
  { name: 'duration', label: 'Expected project duration', options: [] },
  { name: 'arrangement', label: 'Working arrangements', options: ['Remote', 'Hybrid', 'Onsite', 'To be agreed'] },
  { name: 'stakeholders', label: 'Availability of business stakeholders', options: [] },
] as const;

export type VolunteerProject = Record<typeof projectFields[number]['name'], string>;
