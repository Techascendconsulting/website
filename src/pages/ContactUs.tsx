import { privacyPath } from '../content/legal';
import { useCallback, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/InteriorEditorial';
import ContactChallenge from '../components/ContactChallenge';
import './contact-us.css';

const endpoint = import.meta.env.VITE_WEBSITE_CONTACT_ENDPOINT;
const sitekey = import.meta.env.VITE_WEBSITE_CONTACT_TURNSTILE_SITE_KEY;
const enabled = Boolean(endpoint && sitekey);

export default function ContactUs() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [challengeError, setChallengeError] = useState(false);
  const lastPayload = useRef<{ content: string; id: string } | null>(null);
  const challengeFailed = useCallback(() => { setToken(''); setChallengeError(true); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled || !token || status === 'sending' || status === 'sent') return;
    const data = new FormData(event.currentTarget);
    const fields = Object.fromEntries(['name', 'email', 'subject', 'message'].map((name) => [name, String(data.get(name) ?? '').trim()]));
    if (Object.values(fields).some((value) => !value)) { setStatus('error'); return; }
    const content = JSON.stringify(fields);
    if (lastPayload.current?.content !== content) lastPayload.current = { content, id: crypto.randomUUID() };
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, id: lastPayload.current.id, token }),
        signal: AbortSignal.timeout(35_000),
      });
      if (!response.ok || (await response.json()).success !== true) throw new Error('Contact delivery failed');
      setStatus('sent');
    } catch {
      setStatus('error');
      setToken('');
      setAttempt((previous) => previous + 1);
    }
  }

  return <main className="contact-us pt-20">
    <Breadcrumbs current="Contact Us" />
    <div className="creative-wrap contact-us__layout">
      <header>
        <h1>Contact Us</h1>
        <p>Have a question for Tech Ascend Consulting? Send us a message and we’ll direct it to the right team.</p>
        <address>
          <a href="mailto:admin@techascendconsulting.com"><Mail aria-hidden="true" size={20} /> admin@techascendconsulting.com</a>
          <a href="tel:+447359835250"><Phone aria-hidden="true" size={20} /> 07359 835250</a>
          <a href="https://wa.me/447359835250"><MessageCircle aria-hidden="true" size={20} /> Chat on WhatsApp</a>
        </address>
        <nav aria-label="Specialist enquiries">
          <Link to="/contact">Business enquiries <ArrowUpRight aria-hidden="true" size={18} /></Link>
          <Link to="/apply">Professional enquiries <ArrowUpRight aria-hidden="true" size={18} /></Link>
          <Link to="/careers">Careers <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </nav>
      </header>
      <section aria-labelledby="contact-message-title">
        <h2 id="contact-message-title">Send us a message</h2>
        {status === 'sent' ? <p role="status">Thanks. Your message has been sent.</p> : <form onSubmit={submit}>
          {!enabled && <p>Online sending is currently unavailable. You can email <a href="mailto:admin@techascendconsulting.com">admin@techascendconsulting.com</a> directly.</p>}
          <p>Read our <Link className="font-semibold underline" to={privacyPath}>Privacy Policy</Link> before sharing personal information.</p>
          <fieldset disabled={!enabled || status === 'sending'}>
            <label>Full name<input name="name" autoComplete="name" required maxLength={120} /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Subject<input name="subject" required maxLength={150} /></label>
            <label>Message<textarea name="message" rows={5} required maxLength={4000} /></label>
          </fieldset>
          {enabled && <ContactChallenge sitekey={sitekey} onToken={setToken} onError={challengeFailed} attempt={attempt} />}
          {challengeError && <p role="alert">Verification is unavailable. <button className="contact-us__retry" type="button" onClick={() => { setChallengeError(false); setAttempt((previous) => previous + 1); }}>Try verification again</button></p>}
          {status === 'error' && <p role="alert">We couldn’t confirm delivery. Try again or email our support team directly.</p>}
          {enabled && <button className="contact-us__send" type="submit" disabled={!token || status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight aria-hidden="true" size={18} /></button>}
        </form>}
      </section>
    </div>
  </main>;
}
