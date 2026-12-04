import { reviewsPath } from '../content/reviews';
import CorporateLogo from './CorporateLogo';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { scopeByService } from '../content/serviceScope';
import { servicePath, services } from '../content/services';
import { editorial, hasEditorialContent } from '../content/editorial';

import { careerTransitionPath } from '../content/careerTransition';
import { skillsAssessmentPath } from '../content/skillsAssessment';
import { volunteerProgrammeName, volunteerProgrammePath } from '../content/volunteerProgramme';

const groups = [
  {
    title: 'For Professionals',
    links: [
      ['Professional Development', '/professional-development'],
      ['Skills Gap Assessment', skillsAssessmentPath],
      ['BA WorkXP', '/ba-workxp'],
      [volunteerProgrammeName, volunteerProgrammePath],
      ['Register your interest', '/apply'],
    ],
  },
  {
    title: 'For Businesses',
    links: [
      ['Consulting services', '/services'],
      ...services.map(({ name, slug }) => [name, servicePath(slug)]),
      [volunteerProgrammeName, volunteerProgrammePath],
      ['Industries', '/industries'],
      ['Business enquiries', '/contact'],
    ],
  },
  {
    title: 'Our Company',
    links: [
      ['About Tech Ascend', '/about'],
      ['Careers', '/careers'],
      ...(hasEditorialContent(editorial.caseStudies) ? [['Case studies', '/case-studies']] : []),
      ...(hasEditorialContent(editorial.insights) ? [['Insights', '/insights']] : []),
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  function closeMenu() {
    setActiveDropdown(null);
    setIsOpen(false);
  }

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (!navRef.current?.contains(event.target as Node)) closeMenu();
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || !navRef.current?.contains(document.activeElement)) return;
      const trigger = navRef.current.querySelector<HTMLButtonElement>('button[data-dropdown][aria-expanded="true"]');
      if (isOpen) toggleRef.current?.focus();
      else trigger?.focus();
      closeMenu();
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const trigger = nav?.querySelector<HTMLButtonElement>('[data-dropdown][aria-expanded="true"]');
    const panelId = trigger?.getAttribute('aria-controls');
    const panel = panelId && document.getElementById(panelId);
    if (!trigger || !panel) return;

    function alignDropdown() {
      if (!trigger || !panel || !panel.offsetParent) return;
      const container = panel.offsetParent.getBoundingClientRect();
      const anchor = trigger.getBoundingClientRect();
      const inset = 24;
      const max = container.width - panel.offsetWidth - inset;
      panel.style.setProperty('--menu-left', `${Math.max(inset, Math.min(anchor.left - container.left, max))}px`);
    }

    alignDropdown();
    window.addEventListener('resize', alignDropdown);
    const observer = new ResizeObserver(alignDropdown);
    observer.observe(trigger);
    observer.observe(panel);
    return () => {
      window.removeEventListener('resize', alignDropdown);
      observer.disconnect();
    };
  }, [activeDropdown]);

  useEffect(() => {
    closeMenu();
  }, [location.pathname, location.hash]);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="site-nav fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:flex lg:justify-between lg:items-center">
        <div className="flex justify-between items-center h-20">
          <CorporateLogo onClick={closeMenu} />
          <button
            ref={toggleRef}
            type="button"
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isOpen}
            aria-controls="site-navigation"
            onClick={() => isOpen ? closeMenu() : setIsOpen(true)}
            className="lg:hidden rounded-lg p-2 text-slate-700 hover:text-cobalt"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <div id="site-navigation" className={`${isOpen ? 'block' : 'hidden'} lg:flex lg:items-center lg:gap-2 max-h-[calc(100dvh-5rem)] lg:max-h-none overflow-y-auto lg:overflow-visible rounded-b-xl bg-white lg:bg-transparent p-2 lg:p-0`}>
          {groups.map(({ title, links }, index) => (
            <div key={title}>
              <button
                data-dropdown
                type="button"
                aria-expanded={activeDropdown === title}
                aria-controls={`nav-group-${index}`}
                onClick={() => setActiveDropdown((current) => current === title ? null : title)}
                className="flex w-full items-center justify-between gap-1 rounded-lg px-4 py-2.5 font-medium text-navy hover:bg-neutral-blue hover:text-cobalt"
              >
                {title} <ChevronDown aria-hidden="true" className="w-4 h-4" />
              </button>
              <div id={`nav-group-${index}`} hidden={activeDropdown !== title} data-menu={index === 1 ? 'business' : 'other'} className="creative-menu lg:absolute lg:left-[var(--menu-left,1.5rem)] lg:top-full lg:w-[31rem] lg:max-h-[calc(100dvh-5rem)] lg:overflow-y-auto rounded-xl lg:rounded-t-none bg-white lg:border lg:border-blue-edge lg:shadow-2xl">
                <ul className="grid lg:grid-cols-2 gap-1 p-3 lg:p-5">
                  {(title === 'For Professionals' && location.pathname !== '/'
                    ? [...links, ['Career Transition', careerTransitionPath]]
                    : title === 'Our Company' && location.pathname !== '/' ? [...links, ['Reviews and Student Experiences', reviewsPath]] : links).map(([label, href]) => (
                    <li key={label}>
                      <Link to={href} onClick={closeMenu} aria-current={location.pathname.replace(/\/$/, '') === href ? 'page' : undefined}
                        className="block rounded-lg px-3 py-2.5 font-medium text-navy hover:bg-neutral-blue hover:text-cobalt">
                        <span>{label}</span>
                        {href.startsWith('/services/') && (
                          <span className="menu-scope block text-xs leading-relaxed text-slate-600">{scopeByService[href.split('/').pop() ?? '']}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <Link to="/contact-us" onClick={closeMenu} className="block rounded-lg px-4 py-2.5 font-medium text-navy hover:bg-neutral-blue hover:text-cobalt">Contact</Link>
          <Link to="/apply" onClick={closeMenu} className="m-2 lg:m-0 lg:ml-2 block rounded-xl bg-cobalt px-5 py-3 text-center font-semibold text-white hover:brightness-95">Register your interest</Link>
        </div>
      </div>
    </nav>
  );
}
