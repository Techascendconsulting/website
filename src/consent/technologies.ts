export const consentCategories = {
  functional: { title: 'Functional', description: 'Enable optional features you choose to use.' },
  analytics: { title: 'Analytics', description: 'Help us understand how people use the site.' },
  marketing: { title: 'Marketing and advertising', description: 'Measure campaigns or support personalised advertising.' },
} as const;

export type ConsentCategory = keyof typeof consentCategories;
export type OptionalTechnology = {
  id: string;
  category: ConsentCategory;
  provider: string;
  purpose: string;
  // Include any vendor opt-out and listener cleanup in the returned function.
  start: () => () => void;
  cookies?: readonly { name: string; path: string; domain?: string }[];
  localStorageKeys?: readonly string[];
  sessionStorageKeys?: readonly string[];
};

// Add entries only after approval and a policy update. Increment the revision when a disclosed purpose changes.
export const consentRevision = '1';
export const optionalTechnologies: readonly OptionalTechnology[] = [];

// Keep removal instructions for any retired integration that previously stored data on this site.
export const retiredTechnologies: readonly Omit<OptionalTechnology, 'start' | 'provider' | 'purpose'>[] = [];

// Invoke from an approved technology's start function, never while importing its configuration.
export function insertConsentScript(src: string, onLoad?: () => void) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  if (onLoad) script.addEventListener('load', onLoad, { once: true });
  document.head.append(script);
  return () => {
    if (onLoad) script.removeEventListener('load', onLoad);
    script.remove();
  };
}
