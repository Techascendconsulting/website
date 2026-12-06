import { baWorkXpUrl } from '../content/baWorkXp';
import { CookiePreferencesButton } from '../consent/CookieConsent';
import { legalPages } from '../content/legal';
import { reviewsPath } from '../content/reviews';
import { ArrowRight, ArrowUpRight, Linkedin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { services, servicePath } from '../content/services';
import CorporateLogo from './CorporateLogo';
import './site-footer.css';

import { careerTransitionPath } from '../content/careerTransition';
import { skillsAssessmentPath } from '../content/skillsAssessment';
import { volunteerProgrammeName, volunteerProgrammePath } from '../content/volunteerProgramme';

const footerGroups = [
  {
    title: 'For Businesses',
    links: [
      ['Business and Technology Consulting', '/services'],
      ...services.map(({ name, slug }) => [name, servicePath(slug)]),
      [volunteerProgrammeName, volunteerProgrammePath],
      ['Industries', '/industries'],
    ],
  },
  {
    title: 'For Professionals',
    links: [
      ['Professional Development', '/professional-development'],
      ['Business Analysis Training', '/professional-development?concept=studio#pd-experience'],
      ['BA WorkXP', baWorkXpUrl],
      ['Register Your Interest', '/apply?interest=ba-workxp'],
    ],
  },
  {
    title: 'Our Company',
    links: [
      ['About Tech Ascend', '/about'],
      ['Contact Us', '/contact-us'],
      ['Work With Us', '/contact'],
      ['Careers', '/careers'],
    ],
  },
];

function PreFooter() {
  return (
    <section className="pre-footer" aria-labelledby="pre-footer-title">
      <div className="creative-wrap pre-footer__layout">
        <div className="pre-footer__copy">
          <h2 id="pre-footer-title">Let's build what's next.</h2>
          <p>Whether you are looking to develop your professional capabilities or bring specialist expertise into your business, Tech Ascend can help.</p>
        </div>
        <div className="pre-footer__actions">
          <Link to="/contact">Work with us <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link to="/professional-development">Explore our training <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="pre-footer__pattern" aria-hidden="true"><i /><i /><i /></div>
      </div>
    </section>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <div className="site-closing">
      {!['/contact', '/contact-us'].includes(pathname.replace(/\/$/, '')) && <PreFooter />}
      <footer className="site-footer">
        <div className="creative-wrap site-footer__layout">
          <div className="site-footer__main">
            <div className="site-footer__intro">
              <CorporateLogo surface="dark" />
              <h2>Developing talent. Accelerating business growth.</h2>
              <p>Tech Ascend is a talent development and business technology consultancy. We develop workplace-ready professionals and help businesses access specialist expertise, improve operational efficiency and deliver technology-enabled transformation.</p>
            </div>
            <nav className="site-footer__nav" aria-label="Footer navigation">
              {footerGroups.map(({ title, links }) => (
                <div key={title}>
                  <h2>{title}</h2>
                  <ul>
                    {(title === 'For Professionals' && pathname !== '/'
                      ? [...links, ['Skills Gap Assessment', skillsAssessmentPath], ['Career Transition', careerTransitionPath]]
                      : title === 'Our Company' && pathname !== '/' ? [...links, ['Reviews and Student Experiences', reviewsPath]] : links).map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
          <div className="site-footer__contact">
            <h2>Get in touch</h2>
            <address>
              <a href="mailto:admin@techascendconsulting.com">admin@techascendconsulting.com</a>
              <a href="tel:+441617104998">+44 161 710 4998</a>
              <a href="https://uk.linkedin.com/company/tech-ascend-consulting"><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
            </address>
          </div>
          <div className="site-footer__wordmark" aria-hidden="true">Tech Ascend</div>
          <div className="site-footer__legal">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {legalPages.map(([title, to]) => <Link className="py-2" key={to} to={to}>{title}</Link>)}
              <CookiePreferencesButton />
            </div>
            <p>© {new Date().getFullYear()} Tech Ascend Consultancy Ltd. All rights reserved.</p>
            <p>Registered in England and Wales. Company number <a href="https://find-and-update.company-information.service.gov.uk/company/15404695">15404695</a>.</p>
            <p>Registered office: 71–75 Shelton Street, Covent Garden, London, United Kingdom, WC2H 9JQ.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
