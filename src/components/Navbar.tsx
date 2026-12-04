import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { scopeByService } from '../content/serviceScope';
import { servicePath, services } from '../content/services';
import { editorial, hasEditorialContent } from '../content/editorial';

const groups = [
  {
    title: 'For Professionals',
    links: [
      ['Professional Development', '/professional-development'],
      ['BA WorkXP', '/ba-workxp'],
      ['Register your interest', '/apply'],
    ],
  },
  {
    title: 'For Businesses',
    links: [
      ['Consulting services', '/services'],
      ...services.map(({ name, slug }) => [name, servicePath(slug)]),
      ['Industries', '/industries'],
      ['Business enquiries', '/contact'],
    ],
  },
  {
    title: 'Our Company',
    links: [
      ['About Tech Ascend', '/about'],
      ...(hasEditorialContent(editorial.caseStudies) ? [['Case studies', '/case-studies']] : []),
      ...(hasEditorialContent(editorial.reviews) ? [['Reviews', '/reviews']] : []),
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

  useEffect(() => {
    closeMenu();
  }, [location.pathname, location.hash]);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="site-nav fixed top-0 left-0 right-0 z-50 bg-[#0B0F14] shadow-2xl">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:flex lg:justify-between lg:items-center">
        <div className="flex justify-between items-center h-20">
          <Link to="/" onClick={closeMenu} className="flex items-center space-x-3">
            <span aria-hidden="true" className="w-12 h-12 bg-gradient-to-r from-purple-600 to-lime-500 rounded-xl flex items-center justify-center shadow-lg text-white font-bold text-xl">TA</span>
            <span className="flex flex-col">
              <span className="font-bold text-xl leading-5 text-white">Tech Ascend</span>
              <span className="text-sm text-slate-300">Consultancy Limited</span>
            </span>
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isOpen}
            aria-controls="site-navigation"
            onClick={() => isOpen ? closeMenu() : setIsOpen(true)}
            className="lg:hidden rounded-lg p-2 text-slate-300 hover:text-lime-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <div id="site-navigation" className={`${isOpen ? 'block' : 'hidden'} lg:flex lg:items-center lg:gap-2 max-h-[calc(100dvh-5rem)] lg:max-h-none overflow-y-auto lg:overflow-visible rounded-b-xl bg-slate-800 lg:bg-transparent p-2 lg:p-0`}>
          {groups.map(({ title, links }, index) => (
            <div key={title}>
              <button
                data-dropdown
                type="button"
                aria-expanded={activeDropdown === title}
                aria-controls={`nav-group-${index}`}
                onClick={() => setActiveDropdown((current) => current === title ? null : title)}
                className="flex w-full items-center justify-between gap-1 rounded-lg px-4 py-2.5 font-medium text-slate-200 hover:bg-slate-700 hover:text-lime-300"
              >
                {title} <ChevronDown aria-hidden="true" className="w-4 h-4" />
              </button>
              <div id={`nav-group-${index}`} hidden={activeDropdown !== title} data-menu={index === 1 ? 'business' : 'other'} className="creative-menu lg:absolute lg:right-6 lg:top-full lg:w-[31rem] rounded-xl lg:rounded-t-none bg-slate-800 lg:border lg:border-slate-700 lg:shadow-2xl">
                <ul className="grid lg:grid-cols-2 gap-1 p-3 lg:p-5">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <Link to={href} onClick={closeMenu} aria-current={location.pathname.replace(/\/$/, '') === href ? 'page' : undefined}
                        className="block rounded-lg px-3 py-2.5 font-medium text-slate-100 hover:bg-slate-700 hover:text-lime-300">
                        <span>{label}</span>
                        {href.startsWith('/services/') && (
                          <span className="menu-scope block text-xs leading-relaxed text-slate-300">{scopeByService[href.split('/').pop() ?? '']}</span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <Link to="/contact" onClick={closeMenu} className="block rounded-lg px-4 py-2.5 font-medium text-slate-200 hover:bg-slate-700 hover:text-lime-300">Contact</Link>
          <Link to="/apply" onClick={closeMenu} className="m-2 lg:m-0 lg:ml-2 block rounded-xl bg-[#CBEA00] px-5 py-3 text-center font-semibold text-slate-950 hover:brightness-95">Register your interest</Link>
        </div>
      </div>
    </nav>
  );
}
