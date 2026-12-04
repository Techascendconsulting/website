import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HomeAction } from './HomepageEditorial';

export function Breadcrumbs({ parents = [], current }: {
  parents?: { label: string; to: string }[];
  current: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className="bg-[#F3F6FA] text-sm text-slate-700">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-6 py-4">
        {[{ label: 'Home', to: '/' }, ...parents].map(({ label, to }) => (
          <li key={to} className="flex items-center gap-2">
            <Link to={to} className="font-semibold text-cobalt underline-offset-4 hover:underline">{label}</Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

export function InteriorSection({ title, id, variant = 'light', children }: {
  title: string;
  id: string;
  variant?: 'light' | 'lilac' | 'dark';
  children: ReactNode;
}) {
  const backgrounds = {
    light: 'bg-[#F3F6FA] text-[#111C33]',
    lilac: 'bg-[#F3F6FA] text-[#111C33]',
    dark: 'bg-[#111C33] text-white',
  };
  return (
    <section aria-labelledby={id} className={`interior-section ${backgrounds[variant]}`} data-tone={variant}>
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <h2 id={id} className="max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function InteriorEndcap({ title, to, label }: { title: string; to: string; label: string }) {
  return (
    <InteriorSection title={title} id="next-step" variant="dark">
      <div className="mt-6"><HomeAction to={to}>{label}</HomeAction></div>
    </InteriorSection>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 font-semibold text-cobalt underline underline-offset-4 hover:text-navy">
      {children}<ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
    </Link>
  );
}
