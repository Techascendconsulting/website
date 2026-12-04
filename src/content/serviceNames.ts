export const serviceNames = {
  'business-analysis': 'Business Analysis',
  'business-transformation': 'Business Transformation',
  'business-process-improvement': 'Business Process Improvement',
  'digital-transformation': 'Digital Transformation',
  'ai-and-intelligent-automation': 'AI and Intelligent Automation',
  'product-and-delivery-consulting': 'Product and Delivery Consulting',
} as const;

export const servicePath = (slug: string) => `/services/${slug}`;
