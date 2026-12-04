export const skillsAssessmentPath = '/skills-gap-assessment';

export const categories = [
  ['knowledge', 'Business analysis knowledge', 'Understand whether you can explain core business analysis concepts and recognise when they should be applied.'],
  ['practice', 'Practical application', 'Assess your ability to apply business analysis knowledge to realistic organisational challenges.'],
  ['stakeholders', 'Stakeholder engagement', 'Explore your ability to communicate with stakeholders, ask relevant questions and understand different perspectives.'],
  ['problem-solving', 'Problem-solving and analytical thinking', 'Assess how you approach unfamiliar business problems, investigate causes and evaluate potential solutions.'],
  ['projects', 'Business and project understanding', 'Explore your understanding of how organisations operate, how projects originate and how business analysts contribute to change.'],
  ['independent-work', 'Independent working', 'Identify whether you can determine what needs to happen next without relying on someone to assign every activity.'],
  ['interviews', 'Interview readiness', 'Assess your ability to communicate your practical understanding, explain your decisions and respond to experience-based interview questions.'],
  ['confidence', 'Workplace confidence', 'Explore how prepared you feel to take responsibility for business analysis activities in a professional environment.'],
] as const;

const formats = [
  ['scenario', 'Scenario-based questions', 'Apply your knowledge to a realistic business situation.'],
  ['knowledge', 'Practical knowledge questions', 'Show what you know and when a technique would be useful.'],
  ['readiness', 'Workplace readiness questions', 'Show how you would take responsibility for analysis in a workplace setting.'],
  ['confidence', 'Confidence assessment', 'Reflect on how confident you feel alongside the evidence from your answers.'],
  ['interview', 'Interview readiness questions', 'Show how you would explain your experience and decisions.'],
] as const;

type QuestionKind = typeof formats[number][0];
type Answer = string | string[];
export type AssessmentQuestion = {
  id: string;
  kind: QuestionKind;
  competencyId: string;
  prompt: string;
} & (
  | { response: 'text' }
  | { response: 'single' | 'multiple'; options: { id: string; label: string }[] }
);

export type DevelopmentProfile = {
  summary: string;
  strengths: string[];
  gaps: string[];
  readinessIndicators: { competencyId: string; label: string; evidence: string }[];
  priorities: string[];
  recommendations: { label: string; detail: string; href?: string }[];
};

type ApprovedAssessment = {
  version: string;
  questions: readonly AssessmentQuestion[];
  evaluate: (answers: Readonly<Record<string, Answer>>) => Promise<DevelopmentProfile>;
};

type AssessmentDefinition = {
  discipline: string;
  competencies: readonly (readonly [id: string, label: string, description: string])[];
  formats: readonly (readonly [kind: QuestionKind, label: string, description: string])[];
  approvedContent?: ApprovedAssessment;
};

const businessAnalysis: AssessmentDefinition = {
  discipline: 'Business analysis',
  competencies: categories,
  formats,
};

export const assessmentDefinitions: Record<string, AssessmentDefinition> = { 'business-analysis': businessAnalysis };
export const assessment = assessmentDefinitions['business-analysis'];

export const leadFields = [
  'Full name', 'Email address', 'Telephone number, when appropriate', 'Current professional background',
  'Business analysis training status', 'Current job search status', 'Career objectives',
  'Assessment responses and development needs',
];

export function isAssessmentAnswerValid(question: AssessmentQuestion, answer: Answer | undefined) {
  if (question.response === 'text') return typeof answer === 'string' && Boolean(answer.trim());
  const options = new Set(question.options.map(({ id }) => id));
  if (question.response === 'single') return typeof answer === 'string' && options.has(answer);
  return Array.isArray(answer) && answer.length > 0
    && new Set(answer).size === answer.length && answer.every((option) => options.has(option));
}

export async function evaluateApprovedAssessment(
  definition: AssessmentDefinition,
  answers: Readonly<Record<string, Answer>>,
): Promise<DevelopmentProfile | undefined> {
  const content = definition.approvedContent;
  if (!content?.questions.length || content.questions.some((question) => !isAssessmentAnswerValid(question, answers[question.id]))) return undefined;
  const approvedAnswers = Object.fromEntries(content.questions.map(({ id }) => [id, answers[id]]));
  return content.evaluate(approvedAnswers);
}
