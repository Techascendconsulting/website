import { industryData } from './industryData';
import finance from '../assets/industries/financial-services.webp';
import housing from '../assets/industries/housing.webp';
import publicServices from '../assets/industries/public-services.webp';
import retail from '../assets/industries/retail-logistics.webp';
import logistics from '../assets/industries/logistics-and-distribution.webp';
import manufacturing from '../assets/industries/manufacturing.webp';
import healthcare from '../assets/industries/healthcare.webp';
import energy from '../assets/industries/energy-and-utilities.webp';
import education from '../assets/industries/education.webp';
import telecoms from '../assets/industries/telecommunications.webp';

const images: Record<string, string> = {
  'financial-services': finance,
  housing,
  'public-services': publicServices,
  'retail-logistics': retail,
  'logistics-and-distribution': logistics,
  manufacturing,
  healthcare,
  'energy-and-utilities': energy,
  education,
  telecommunications: telecoms,
};

export const industries = industryData.map((industry) => ({ ...industry, image: images[industry.id] }));
export { industryLink } from './industryData';
