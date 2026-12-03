import { Link } from 'react-router-dom';

const footerLinks = [
  ['For Professionals', '/#professionals'],
  ['BA WorkXP', '/#ba-workxp'],
  ['For Businesses', '/#businesses'],
  ['Our Company', '/#our-approach'],
  ['Contact', '/contact'],
];

export default function Footer() {
  return (
    <footer className="bg-[#0B0F14] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <span aria-hidden="true" className="w-10 h-10 bg-gradient-to-r from-purple-600 to-lime-500 rounded-lg flex items-center justify-center font-bold text-xl">TA</span>
              <span className="flex flex-col">
                <span className="font-bold text-lg leading-5">Tech Ascend</span>
                <span className="text-sm text-slate-300">Consultancy Limited</span>
              </span>
            </Link>
            <p className="text-slate-300 max-w-md">Professional development and business consulting.</p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {footerLinks.map(([label, href]) => (
                <li key={label}><Link to={href} className="text-slate-300 hover:text-lime-300">{label}</Link></li>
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
