import { useEffect, useRef } from 'react';

type Turnstile = {
  render: (element: HTMLElement, config: {
    sitekey: string;
    action: string;
    size: 'flexible';
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }) => string;
  remove: (widget: string) => void;
};
const widgetWindow = window as Window & { turnstile?: Turnstile };

function loadTurnstile() {
  if (widgetWindow.turnstile) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const id = 'website-contact-challenge-script';
    const existing = document.getElementById(id);
    const script = existing ?? document.createElement('script');
    script.addEventListener('load', () => resolve(), { once: true });
    script.addEventListener('error', () => { script.remove(); reject(new Error('Challenge unavailable')); }, { once: true });
    if (!existing) {
      script.id = id;
      script.setAttribute('src', 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit');
      script.setAttribute('async', '');
      document.head.append(script);
    }
  });
}

export default function ContactChallenge({ sitekey, onToken, onError, attempt }: {
  sitekey: string; onToken: (token: string) => void; onError: () => void; attempt: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    let widget: string | undefined;
    loadTurnstile().then(() => {
      if (!active || !host.current) return;
      if (!widgetWindow.turnstile) throw new Error('Challenge unavailable');
      widget = widgetWindow.turnstile.render(host.current, {
        sitekey, action: 'website_contact', size: 'flexible',
        callback: onToken, 'expired-callback': () => onToken(''), 'error-callback': onError,
      });
    }).catch(() => { if (active) onError(); });
    return () => {
      active = false;
      if (widget !== undefined) widgetWindow.turnstile?.remove(widget);
    };
  }, [sitekey, onToken, onError, attempt]);
  return <div ref={host} />;
}
