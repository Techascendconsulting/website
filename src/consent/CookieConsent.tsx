import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { privacyPath } from '../content/legal';
import { availableCategories, preferenceKey, readPreferences, syncTechnologies, writePreferences } from './preferences';
import { consentCategories, optionalTechnologies, type ConsentCategory } from './technologies';
import './cookie-consent.css';

const OpenPreferences = createContext<() => void>(() => {});
const hasOptional = availableCategories.length > 0;

export function CookiePreferencesButton() {
  const open = useContext(OpenPreferences);
  return <button className="cookie-preferences-link py-2" type="button" onClick={open}>Cookie Preferences</button>;
}

export default function CookieConsent({ children }: { children: ReactNode }) {
  const [record, setRecord] = useState(readPreferences);
  const [draft, setDraft] = useState<ConsentCategory[]>([]);
  const [error, setError] = useState(false);
  const [saved, setSaved] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const banner = useRef<HTMLElement>(null);
  const running = useRef(new Map<string, () => void>());
  const openButton = useRef<HTMLElement | null>(null);

  function open() {
    setDraft(record?.allowed ?? []);
    setError(false);
    openButton.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
  }

  function restoreFocus() {
    if (openButton.current?.isConnected) openButton.current.focus();
    else banner.current?.focus();
  }

  function save(method: 'accept-all' | 'reject-optional' | 'save-preferences', choices: ConsentCategory[]) {
    const next = writePreferences(method, choices);
    syncTechnologies(next, running.current);
    setRecord(next);
    setError(!next);
    setSaved(Boolean(next));
    if (next) close();
  }

  useEffect(() => {
    syncTechnologies(record, running.current);
    if (!hasOptional) return;

    function refresh() {
      setRecord(readPreferences());
    }
    function onStorage(event: StorageEvent) {
      if (event.key === preferenceKey || event.key === null) refresh();
    }
    const expiresIn = record ? Math.max(0, record.expiresAt - Date.now()) : 0;
    const expiry = expiresIn ? window.setTimeout(refresh, Math.min(expiresIn + 10, 2_147_483_647)) : undefined;
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(expiry);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [record]);

  return <OpenPreferences.Provider value={open}>
    {children}
    <p className="sr-only" role="status">{saved ? 'Cookie preferences saved.' : ''}</p>
    {hasOptional && !record && <aside className="cookie-banner" ref={banner} tabIndex={-1} aria-labelledby="cookie-banner-title">
      <h2 id="cookie-banner-title">Your cookie choices</h2>
      <p>Choose which optional technologies we can use. You can change your choices at any time.</p>
      <CookiePolicyLinks />
      <div className="cookie-actions">
        <button type="button" onClick={() => save('accept-all', availableCategories)}>Accept all</button>
        <button type="button" onClick={() => save('reject-optional', [])}>Reject optional cookies</button>
      </div>
      <button className="cookie-text-button" type="button" onClick={open}>Manage cookie preferences</button>
      {error && <p role="alert">Your browser could not save your choice. Optional technologies are off.</p>}
    </aside>}
    <dialog className="cookie-dialog" ref={dialog} onClose={restoreFocus} aria-labelledby="cookie-dialog-title" aria-describedby="cookie-dialog-description">
      <header>
        <h2 id="cookie-dialog-title">Cookie preferences</h2>
        <button type="button" className="cookie-text-button" onClick={close}>Close</button>
      </header>
      <p id="cookie-dialog-description">{hasOptional
        ? 'Optional technologies stay off unless you allow them. You can withdraw permission here at any time.'
        : 'No optional technologies are active on this website. There are no preferences to save right now.'}</p>
      <div className="cookie-category">
        <strong>Strictly necessary</strong>
        <p>These technologies support essential website functions. When optional technologies are available, this includes remembering the choice you make here.</p>
      </div>
      {availableCategories.map((category) => <label className="cookie-category cookie-toggle" key={category}>
        <span>
          <strong>{consentCategories[category].title}</strong>
          <span>{consentCategories[category].description}</span>
          {optionalTechnologies.filter((technology) => technology.category === category).map(({ id, provider, purpose }) =>
            <span key={id}>{provider} — {purpose}</span>)}
        </span>
        <input type="checkbox" checked={draft.includes(category)} onChange={(event) => {
          const enabled = event.currentTarget.checked;
          setDraft((current) => enabled ? [...current, category] : current.filter((item) => item !== category));
        }} />
      </label>)}
      <CookiePolicyLinks onNavigate={close} />
      {error && <p role="alert">Your browser could not save your choice. Optional technologies are off.</p>}
      {hasOptional && <div className="cookie-actions">
        <button type="button" onClick={() => save('accept-all', availableCategories)}>Accept all</button>
        <button type="button" onClick={() => save('reject-optional', [])}>Reject optional cookies</button>
        <button type="button" onClick={() => save('save-preferences', draft)}>Save preferences</button>
      </div>}
    </dialog>
  </OpenPreferences.Provider>;
}

function CookiePolicyLinks({ onNavigate }: { onNavigate?: () => void }) {
  return <div className="cookie-policy-links">
    <Link onClick={onNavigate} to={privacyPath}>Privacy Policy</Link>
    <Link onClick={onNavigate} to="/cookie-policy">Cookie Policy</Link>
  </div>;
}
