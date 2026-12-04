import analysis from '../assets/workplace/focused-analysis.webp';
import workshop from '../assets/workplace/process-workshop.webp';
import discussion from '../assets/workplace/consulting-meeting.webp';

export const analysisScenes = [
  { src: analysis, alt: 'An analyst reviewing a process map and charts on a laptop' },
  { src: workshop, alt: 'Colleagues reviewing a process together at a workshop' },
  { src: discussion, alt: 'Colleagues discussing business needs around a conference table' },
];

const asset = (file: string) => `${import.meta.env.BASE_URL}creative/${file}`;

export const creativeAssets = {
  lead: asset('navy-consulting.webp'),
  operations: asset('operations-workshop.webp'),
  analyst: asset('focused-analyst.webp'),
  scrum: asset('scrum-team.webp'),
};
