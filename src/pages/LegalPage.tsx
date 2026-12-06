import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { preferenceDays, preferenceKey } from '../consent/preferences';
import { Breadcrumbs } from '../components/InteriorEditorial';
import { legalAddress, legalEffectiveDate, legalEmail, legalPages, privacyPath } from '../content/legal';

type Section = { id: string; title: string; body: ReactNode };
const email = <a href={`mailto:${legalEmail}`}>{legalEmail}</a>;
const identity = <>Tech Ascend Consultancy Ltd is registered in England and Wales under company number 15404695. Our registered office is {legalAddress}.</>;

const policies: Record<string, Section[]> = {
  [privacyPath]: [
    { id: 'who-we-are', title: 'Who we are', body: <><p>{identity} We are the controller for personal information covered by this notice. We provide talent development, practical professional training, business consulting and technology services.</p><p>BA WorkXP is our flagship training and workplace experience platform. This notice covers the corporate website and related enquiries. Refer to the information provided on BA WorkXP for processing when using that separate platform.</p></> },
    { id: 'information', title: 'Information we handle', body: <><ul>
      <li><strong>Visits:</strong> when your browser requests a page or asset, hosting infrastructure receives technical information such as your IP address, browser information and the requested URL.</li>
      <li><strong>Direct enquiries:</strong> if you email, call or message us, we receive your contact details, message and any information you choose to provide about training, career transition, consulting, a project, the volunteer programme or recruitment.</li>
      <li><strong>Professional and career-transition form previews:</strong> the fields cover name, email, phone and country, employment status, your main business analysis challenge, previous training or certifications, and financial and decision readiness. The previews do not send your answers.</li>
      <li><strong>Business and volunteer form previews:</strong> the fields cover company and contact details, industry and size, support needs, project objectives, status, budget, timescales and delivery arrangements. Talent fields ask about roles, skills, numbers, timing and working arrangements. Volunteer fields ask about project suitability and stakeholder availability. The previews do not send your answers.</li>
      <li><strong>Assessment and careers:</strong> the assessment preview runs in your browser. Its results preview shows example results. We do not accept applications or CV uploads through the careers directory.</li>
      <li><strong>Campaign links:</strong> the site reads the landing path and standard UTM labels from the URL into browser memory. It does not send them to an enquiry provider in this version.</li>
    </ul><p>Online submissions are currently unavailable. The enquiry email action opens your email application without including your form answers. You can contact us at {email}. Please keep messages relevant and avoid sending sensitive or confidential information unless we agree a suitable way to receive it.</p></> },
    { id: 'purposes', title: 'Why we use information', body: <ul>
      <li><strong>Legitimate interests:</strong> to respond to general, business, recruitment and volunteer enquiries, understand the support requested, maintain relevant correspondence and protect the website from misuse. Our interests are communicating with people who contact us, running our business and keeping the site secure.</li>
      <li><strong>Contract or steps at your request before a contract:</strong> where necessary to discuss training or services you ask to purchase personally, assess suitability as part of that request or provide services you agree to receive.</li>
      <li><strong>Legal obligation:</strong> where applicable, to comply with statutory record-keeping requirements or respond to binding legal requests.</li>
      <li><strong>Consent:</strong> where we separately ask for permission to send optional marketing. You can enquire without agreeing to marketing.</li>
    </ul> },
    { id: 'sharing', title: 'Who receives information', body: <><p>Hostinger UK Limited provides website hosting and the corporate mailbox. It processes technical request information to deliver the site and processes messages sent to our corporate mailbox. Our telephone provider handles calls. We may also share relevant information with professional advisers where necessary. If you choose the WhatsApp link, you use WhatsApp under its own privacy information. We may share relevant information when required by law.</p><p>GoHighLevel and Calendly are not connected to the corporate website. Supabase, Cloudflare Turnstile and Resend are part of an online contact integration that is unavailable in this version. Trustpilot is linked as an external site. See our <Link to="/cookie-policy">Cookie Policy</Link> for browser storage and external services.</p></> },
    { id: 'retention', title: 'How long information is kept', body: <p>We retain closed enquiries that do not proceed for 12 months after the last meaningful contact. We retain unsolicited recruitment correspondence where there is no active vacancy for six months after closure. We retain accounting and statutory records for the periods required by law. For active engagements, we keep the information needed to deliver the service and retain relevant records afterwards only where needed for legal obligations, complaints or disputes. The company director or an authorised administrator reviews retention, deletion and exceptions. Answers held in browser memory are cleared when the page is closed or reloaded.</p> },
    { id: 'transfers', title: 'International transfers', body: <p>The website’s primary hosting is in the United Kingdom, with backups in Germany. Hostinger Mail stores mailbox data and backups in France or Germany. These EU destinations are covered by UK adequacy regulations. Hostinger’s <a href="https://www.hostinger.com/uk/legal/dpa">Data Processing Addendum</a> provides for the EU Standard Contractual Clauses and the UK International Data Transfer Addendum where applicable to restricted onward transfers. Contact {email} for information about safeguards relevant to your data or to request a copy.</p> },
    { id: 'rights', title: 'Your rights', body: <><p>Depending on the circumstances, you can ask for access to your personal information, correction, erasure, restriction or a portable copy. You can withdraw consent where we rely on it, without affecting processing before withdrawal.</p><p><strong>You have the right to object to direct marketing and may object to processing based on legitimate interests.</strong> The corporate site does not make solely automated decisions about training admission, recruitment or project acceptance. Assessment previews are not used to make those decisions.</p><p>Write to {email} to exercise a right or raise a data protection complaint. The company director handles privacy complaints. We will acknowledge your complaint within 30 days, investigate it and explain the outcome. You can also <a href="https://ico.org.uk/make-a-complaint/">complain to the Information Commissioner’s Office</a>.</p></> },
    { id: 'marketing', title: 'Marketing preferences', body: <p>Where we ask you to opt in to marketing, the choice is separate from your enquiry. You can withdraw permission using the unsubscribe link in a marketing email or by contacting {email}.</p> },
    { id: 'security', title: 'Security', body: <p>Our approach is to limit information to what is needed for the relevant purpose. The online contact integration is designed to verify submissions and validate requests before forwarding a message. Please avoid sending passwords, payment details or identity documents in an enquiry.</p> },
    { id: 'contact', title: 'Contact and updates', body: <p>For privacy questions or requests, email {email} or write to our registered office. We will update this notice when relevant processing changes.</p> },
  ],
  '/cookie-policy': [
    { id: 'scope', title: 'What this policy covers', body: <p>This policy applies to the Tech Ascend corporate website. Cookies and similar technologies can store or access information on your device. The rules can also apply to web storage, pixels and other tracking technologies.</p> },
    { id: 'browser-storage', title: 'Browser storage and essential functions', body: <><p>The corporate website hosted by Hostinger does not currently set first-party cookies or use session storage or IndexedDB. There are no optional choices to store in this version. Forms and previews use temporary page memory to display your answers, progress or example results. That information is cleared when the page is reloaded. Browser caching of website files is subject to your browser and the hosting response.</p><p>Campaign labels in an incoming URL can be read in memory for attribution. The current enquiry previews do not send those labels to a provider.</p></> },
    { id: 'optional-technologies', title: 'Functional, analytics and advertising technologies', body: <p>The site has no optional preference storage, analytics tags or advertising pixels. Optional analytics and advertising are disabled. Cookie Preferences in the footer shows the current status. The site prompts for consent only if optional technologies that require it are introduced.</p> },
    { id: 'third-parties', title: 'External services', body: <p>Links to Trustpilot, LinkedIn, WhatsApp and BA WorkXP take you to separate services. Those services can use their own technologies when you visit them. The website does not embed Trustpilot or Calendly. Cloudflare Turnstile is part of the unavailable contact integration and is not loaded in this version.</p> },
    { id: 'choices', title: 'Your choices and future changes', body: <p>You can open Cookie Preferences from the footer at any time. If we introduce technologies that require consent, we will ask before using them. We will use the first-party local storage entry <code>{preferenceKey}</code> only to remember and enforce your decision for up to {preferenceDays} days. It holds your choices, when and how you made them, and the applicable policy scope. You can refuse optional technologies, change your choices or withdraw consent through Cookie Preferences. Browser settings can also clear stored site data. For information about personal data, see our <Link to={privacyPath}>Privacy Policy</Link>. For questions, contact {email}.</p> },
  ],
  '/terms-and-conditions': [
    { id: 'company', title: 'Who operates this website', body: <p>{identity} These terms cover use of the Tech Ascend corporate website at techascendconsulting.com.</p> },
    { id: 'acceptable-use', title: 'Access and acceptable use', body: <p>You may browse the site and use its enquiry channels for lawful purposes. Please do not interfere with the site, circumvent access controls, impersonate others, submit harmful software or information you have no right to share, or use the site to send spam.</p> },
    { id: 'materials', title: 'Intellectual property and permitted use', body: <p>Tech Ascend and BA WorkXP materials, including text, illustrations, videos, training resources and project materials, belong to Tech Ascend or their respective rights holders. You may view the corporate site for personal use or to evaluate our services. Unless the law or an applicable licence permits it, obtain written permission before reproducing, redistributing or commercially using protected materials. Access to a preview does not grant a licence to reuse proprietary training or project content.</p> },
    { id: 'information', title: 'Website information and external links', body: <p>We aim to keep the information accurate and available. Content, previews and links may change, and access may be interrupted. Website information is general and should not be treated as advice for a specific business or career decision. Linked services are governed by their own terms and privacy information.</p> },
    { id: 'enquiries', title: 'Enquiries, training and consulting', body: <p>Submitting an enquiry does not create a contract or secure a place, specialist or project slot. Consulting work is subject to separately agreed scope and commercial terms. BA WorkXP enrolment, fees, payment, cancellation and refunds are covered by separate terms supplied before enrolment. Training does not guarantee employment, salary or a particular career outcome.</p> },
    { id: 'assessment', title: 'Skills Gap Assessment', body: <p>Assessment previews and example results are illustrative. They do not certify professional competence, determine admission or employment, or provide a guarantee of suitability for a role.</p> },
    { id: 'careers-volunteering', title: 'Careers and the volunteer programme', body: <p>Role profiles describe potential future opportunities. A role is open only if expressly advertised as a current vacancy. Volunteer opportunities depend on suitability, availability and approved participation, confidentiality and data protection arrangements. An enquiry does not guarantee participant availability, work or deliverables. Any participation is subject to separate agreements and applicable law.</p> },
    { id: 'liability', title: 'Liability and statutory rights', body: <p>Nothing in these terms limits liability for death or personal injury caused by negligence, fraud or fraudulent misrepresentation, or any liability that cannot lawfully be limited. Consumers retain their statutory rights. Any other liability is assessed under applicable law, taking account of the nature and foreseeable consequences of the loss.</p> },
    { id: 'law', title: 'Applicable law and jurisdiction', body: <p>The law of England and Wales applies. The courts of England and Wales have jurisdiction, subject to mandatory consumer protections, including any right to bring proceedings in the courts of the place where you live.</p> },
    { id: 'changes', title: 'Changes and questions', body: <p>We may update the website and these terms. Changes apply to future use once published and do not amend an existing engagement agreement. Contact {email} with questions.</p> },
  ],
};

export default function LegalPage({ policy }: { policy: typeof legalPages[number] }) {
  const [title, path, description] = policy;
  const sections = policies[path];

  return <main className="pt-20 text-navy">
    <Breadcrumbs current={title} />
    <header className="bg-neutral-blue py-12 md:py-20">
      <div className="creative-wrap">
        <p className="text-sm font-semibold text-cobalt">Version 1.0{!legalEffectiveDate && ' · Draft for approval'}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg">{description}</p>
        <p className="mt-4 text-sm">{legalEffectiveDate ? `Effective date: ${legalEffectiveDate}` : 'Effective date pending publication approval.'}</p>
      </div>
    </header>
    <div className="creative-wrap grid min-w-0 gap-10 py-12 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16">
      <nav aria-label="On this page" className="self-start rounded-xl border border-blue-edge p-5 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
        <h2 className="mb-3 font-bold">On this page</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm">
          {sections.map(({ id, title }) => <li key={id}><a className="inline-block py-1 text-cobalt underline underline-offset-4" href={`#${id}`}>{title}</a></li>)}
        </ol>
      </nav>
      <article className="min-w-0 max-w-[72ch] space-y-10 text-base leading-relaxed [overflow-wrap:anywhere] [&_a]:text-cobalt [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {sections.map(({ id, title, body }, index) => <section key={id} id={id} className="scroll-mt-24 border-b border-blue-edge pb-8" aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`} className="mb-3 text-2xl font-bold">{index + 1}. {title}</h2>
          <div className="space-y-3">{body}</div>
        </section>)}
      </article>
    </div>
  </main>;
}
