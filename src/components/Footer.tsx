import CorporateLogo from './CorporateLogo';
import { Link } from 'react-router-dom';

const footerLinks = [
  ['For Professionals', '/professional-development'],
  ['BA WorkXP', '/ba-workxp'],
  ['For Businesses', '/services'],
  ['Our Company', '/about'],
  ['Contact', '/contact'],
];

export default function Footer() {
  return (
    <footer className="bg-[#111C33] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="mb-4"><CorporateLogo surface="dark" /></div>
            <p className="text-slate-300 max-w-md">Professional development and business consulting.</p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {footerLinks.map(([label, href]) => (
                <li key={label}><Link to={href} className="text-slate-300 hover:text-ice">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="border-t border-slate-800 mt-10 pt-6 text-slate-400 text-sm">
          © {new Date().getFullYear()} Tech Ascend Consultancy Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
