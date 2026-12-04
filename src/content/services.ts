import { serviceNames } from './serviceNames';
export { servicePath } from './serviceNames';
import analysis from '../assets/workplace/focused-analysis.webp';
import transformation from '../assets/workplace/strategy-discussion.webp';
import process from '../assets/workplace/process-workshop.webp';
import technology from '../assets/workplace/team-meeting.webp';
import delivery from '../assets/workplace/consulting-meeting.webp';

type ServiceLayout = 'editorial' | 'feature' | 'split';

type ServiceDefinition = {
  slug: string;
  name: string;
  image: string;
  layout: ServiceLayout;
  related: string[];
};

export const services: ServiceDefinition[] = [
  { slug: 'business-analysis', name: serviceNames['business-analysis'], image: analysis, layout: 'split', related: ['business-process-improvement', 'product-and-delivery-consulting'] },
  { slug: 'business-transformation', name: serviceNames['business-transformation'], image: transformation, layout: 'feature', related: ['digital-transformation', 'product-and-delivery-consulting'] },
  { slug: 'business-process-improvement', name: serviceNames['business-process-improvement'], image: process, layout: 'editorial', related: ['business-analysis', 'ai-and-intelligent-automation'] },
  { slug: 'digital-transformation', name: serviceNames['digital-transformation'], image: technology, layout: 'split', related: ['business-transformation', 'ai-and-intelligent-automation'] },
  { slug: 'ai-and-intelligent-automation', name: serviceNames['ai-and-intelligent-automation'], image: analysis, layout: 'feature', related: ['business-process-improvement', 'digital-transformation'] },
  { slug: 'product-and-delivery-consulting', name: serviceNames['product-and-delivery-consulting'], image: delivery, layout: 'editorial', related: ['business-analysis', 'business-transformation'] },
];
