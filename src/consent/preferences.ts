import { consentRevision, optionalTechnologies, retiredTechnologies, type ConsentCategory, type OptionalTechnology } from './technologies';

export const preferenceKey = 'tech-ascend-cookie-preferences';
export const preferenceDays = 90;
const lifetime = preferenceDays * 24 * 60 * 60 * 1000;

export const availableCategories = [...new Set(optionalTechnologies.map(({ category }) => category))];
// Adding a provider or changing its stated purpose automatically requires renewed consent.
const scope = JSON.stringify([consentRevision, optionalTechnologies.map(({ id, category, provider, purpose }) =>
  JSON.stringify([id, category, provider, purpose])).sort()]);

type ConsentMethod = 'accept-all' | 'reject-optional' | 'save-preferences';

export type ConsentRecord = {
  scope: string;
  method: ConsentMethod;
  allowed: ConsentCategory[];
  decidedAt: number;
  expiresAt: number;
};

export function readPreferences(): ConsentRecord | null {
  if (!availableCategories.length) return null;
  try {
    const raw = window.localStorage.getItem(preferenceKey);
    if (!raw) return null;
    const record = JSON.parse(raw) as Partial<ConsentRecord> | null;
    const now = Date.now();
    if (record?.scope === scope && Array.isArray(record.allowed)
      && record.allowed.every((category) => availableCategories.includes(category))
      && (record.method === 'accept-all' || record.method === 'reject-optional' || record.method === 'save-preferences')
      && typeof record.decidedAt === 'number' && record.decidedAt <= now
      && record.expiresAt === record.decidedAt + lifetime && record.expiresAt > now) {
      return record as ConsentRecord;
    }
  } catch {
    // Unavailable storage and unrecognised records fail closed.
  }
  return null;
}

export function writePreferences(method: ConsentMethod, choices: ConsentCategory[]): ConsentRecord | null {
  const decidedAt = Date.now();
  const record: ConsentRecord = {
    scope, method, decidedAt, expiresAt: decidedAt + lifetime,
    allowed: availableCategories.filter((category) => choices.includes(category)),
  };
  try {
    window.localStorage.setItem(preferenceKey, JSON.stringify(record));
    return record;
  } catch {
    try { window.localStorage.removeItem(preferenceKey); } catch { /* Storage is unavailable. */ }
    return null;
  }
}

type StorageFootprint = Pick<OptionalTechnology, 'cookies' | 'localStorageKeys' | 'sessionStorageKeys'>;

function clearStorage({ cookies = [], localStorageKeys = [], sessionStorageKeys = [] }: StorageFootprint) {
  for (const { name, path, domain } of cookies) {
    const domainAttribute = domain ? `; Domain=${domain}` : '';
    document.cookie = `${name}=; Max-Age=0; Path=${path}${domainAttribute}`;
  }
  try {
    for (const key of localStorageKeys) window.localStorage.removeItem(key);
  } catch { /* The browser may block storage access. */ }
  try {
    for (const key of sessionStorageKeys) window.sessionStorage.removeItem(key);
  } catch { /* The browser may block storage access. */ }
}

export function syncTechnologies(record: ConsentRecord | null, running: Map<string, () => void>) {
  const allowed = record && record.expiresAt > Date.now() ? record.allowed : [];
  const denied = optionalTechnologies.filter(({ category }) => !allowed.includes(category));
  let reload = false;

  for (const technology of denied) {
    const stop = running.get(technology.id);
    if (stop) {
      try { stop(); } catch { /* The reload also stops scripts whose teardown fails. */ }
      running.delete(technology.id);
      reload = true;
    }
    clearStorage(technology);
  }
  for (const technology of retiredTechnologies) clearStorage(technology);

  if (reload) {
    // Removing a script tag alone cannot stop code that has already executed.
    window.location.reload();
    return;
  }

  for (const technology of optionalTechnologies) {
    if (allowed.includes(technology.category) && !running.has(technology.id)) {
      running.set(technology.id, technology.start());
    }
  }
}
