import analysisLead from '../assets/service-stories/analysis-lead.webp';
import analysisDetail from '../assets/service-stories/analysis-detail.webp';
import processLead from '../assets/service-stories/process-lead.webp';
import processDetail from '../assets/service-stories/process-detail.webp';
import aiLead from '../assets/service-stories/ai-lead.webp';
import aiDetail from '../assets/service-stories/ai-detail.webp';
import deliveryLead from '../assets/service-stories/delivery-lead.webp';
import deliveryDetail from '../assets/service-stories/delivery-detail.webp';

export const serviceStories = {
  'business-analysis': {
    variant: 'analysis',
    photos: [
      { src: analysisLead, alt: 'A business analyst interviews a frontline colleague about a customer journey' },
      { src: analysisDetail, alt: 'Hands arranging evidence and a customer journey map on a worktable' },
    ],
    visualLabel: 'Explore the analysis example',
  },
  'business-process-improvement': {
    variant: 'process',
    photos: [
      { src: processLead, alt: 'Colleagues map a dispatch process at an operational workbench' },
      { src: processDetail, alt: 'A dispatch team checks how requests move through its workspace' },
    ],
    visualLabel: 'See how the process changes',
  },
  'ai-and-intelligent-automation': {
    variant: 'automation',
    photos: [
      { src: aiLead, alt: 'Operations colleagues examine an exception at an invoice review station' },
      { src: aiDetail, alt: 'An analyst checks an exception against a source document' },
    ],
    visualLabel: 'See where human review fits',
  },
  'product-and-delivery-consulting': {
    variant: 'delivery',
    photos: [
      { src: deliveryLead, alt: 'A software delivery team discusses work at a Scrum board' },
      { src: deliveryDetail, alt: 'Two delivery teammates review an item from the sprint backlog' },
    ],
    visualLabel: 'Try the sprint board',
  },
};

export type StorySlug = keyof typeof serviceStories;

export function hasServiceStory(slug: string): slug is StorySlug {
  return Object.prototype.hasOwnProperty.call(serviceStories, slug);
}
