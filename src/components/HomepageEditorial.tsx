import type { ReactNode } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PhotoHero({ title, image, imageSet, children }: {
  title: ReactNode;
  image: string;
  imageSet?: string;
  children: ReactNode;
}) {
  return (
    <header className="grid min-h-[36rem] bg-[#111C33] text-white lg:grid-cols-[55%_45%]">
      <div className="mx-auto flex w-full max-w-3xl flex-col justify-center px-6 py-14 sm:px-10 lg:mr-0 lg:pb-20 lg:pt-20 xl:pl-12">
        <h1 className="max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.055em] sm:text-6xl xl:text-7xl">{title}</h1>
        {children}
      </div>
      <div className="relative min-h-64 overflow-hidden sm:min-h-80">
        <img src={image} srcSet={imageSet} sizes="(min-width: 1024px) 45vw, 100vw" alt="Professionals working together around a meeting table" width={1672} height={941} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
      </div>
    </header>
  );
}

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id} className="max-w-3xl text-balance text-3xl font-bold leading-[1.12] tracking-[-0.045em] sm:text-5xl">{children}</h2>;
}

export function HomeAction({ to, children, tone = 'primary' }: { to: string; children: ReactNode; tone?: 'primary' | 'inverse' | 'text' | 'outline' }) {
  const appearances = {
    primary: 'bg-cobalt px-5 text-white hover:bg-[#1848CD]',
    outline: 'border border-navy/30 px-5 text-navy hover:border-cobalt hover:text-cobalt',
    inverse: 'border border-white/50 px-5 text-white hover:border-ice hover:text-ice',
    text: 'text-cobalt underline decoration-ice underline-offset-4 hover:decoration-cobalt',
  };
  return (
    <Link to={to} className={`inline-flex min-h-12 w-fit items-center gap-3 rounded-sm py-2 font-semibold ${appearances[tone]}`}>
      {children}<ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
    </Link>
  );
}

export function Paragraphs({ items }: { items: string[] }) {
  return <div className="space-y-4 leading-relaxed">{items.map((text) => <p key={text}>{text}</p>)}</div>;
}

export function SupportingDetail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-y border-current/20">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        {title}<Plus aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" />
      </summary>
      <div className="pb-5">{children}</div>
    </details>
  );
}

export function EditorialComparison({ items }: { items: { label: string; description: string }[] }) {
  return (
    <dl className="grid gap-x-5 border-t border-white/20 sm:grid-cols-2">
      {items.map(({ label, description }) => (
        <div key={label} className="border-b border-white/20 py-3">
          <dt className="text-sm font-semibold text-ice">{label}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-slate-200">{description}</dd>
        </div>
      ))}
    </dl>
  );
}
