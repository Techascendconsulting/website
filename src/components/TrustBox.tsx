import { useEffect, useRef } from 'react';
import { trustpilotProfile } from '../content/reviews';

const scriptUrl = 'https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js';
const businessUnit = import.meta.env.VITE_TRUSTPILOT_BUSINESS_UNIT_ID?.trim();
const template = import.meta.env.VITE_TRUSTPILOT_TEMPLATE_ID?.trim();
const height = import.meta.env.VITE_TRUSTPILOT_WIDGET_HEIGHT?.trim();
const idPattern = /^[a-f\d]{24}$/i;
const configured = !!businessUnit && idPattern.test(businessUnit) && !!template && idPattern.test(template)
  && !!height && /^[1-9]\d{1,3}px$/.test(height);

type TrustpilotWindow = Window & { Trustpilot?: { loadFromElement: (element: HTMLElement) => void } };

export default function TrustBox() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!configured || !box.current) return;
    const element = box.current;
    const browser = window as TrustpilotWindow;
    const load = () => browser.Trustpilot?.loadFromElement(element);
    if (browser.Trustpilot) {
      load();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${scriptUrl}"]`);
    const script = existing ?? document.createElement('script');
    script.addEventListener('load', load, { once: true });
    if (!existing) {
      script.src = scriptUrl;
      script.async = true;
      script.addEventListener('error', () => script.remove(), { once: true });
      document.head.append(script);
    }
    return () => script.removeEventListener('load', load);
  }, []);

  if (!configured) return null;
  return <div ref={box} className="trustpilot-widget" data-locale="en-GB"
    data-template-id={template} data-businessunit-id={businessUnit} data-style-height={height}
    data-style-width="100%" data-theme="light">
    <a href={trustpilotProfile} target="_blank" rel="noopener">Trustpilot</a>
  </div>;
}
