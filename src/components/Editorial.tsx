import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { EditorialContent } from '../content/editorial';

export function EditorialHero({ title, image, parent, layout = 'split', visual, children }: {
  title: string;
  image?: string;
  parent?: { label: string; to: string };
  layout?: 'editorial' | 'feature' | 'split';
  visual?: ReactNode;
  children?: ReactNode;
}) {
  const feature = layout === 'feature' && image;
  const split = layout === 'split' && (image || visual);

  return (
    <header data-layout={layout} className={`interior-masthead relative isolate overflow-hidden ${layout === 'editorial' ? 'bg-slate-100 text-slate-950' : 'bg-[#0F172A] text-white'}`}>
      {feature && (
        <>
          <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 -z-10 bg-slate-950/75" aria-hidden="true" />
        </>
      )}
      <div className={`mx-auto max-w-7xl px-6 py-16 sm:py-24 ${split ? 'grid gap-9 lg:grid-cols-2 lg:items-center' : ''}`}>
        <div className="interior-masthead__copy">
          {parent && <Link to={parent.to} className={`inline-block font-semibold underline underline-offset-4 ${layout === 'editorial' ? 'text-purple-800' : 'text-lime-300'}`}>{parent.label}</Link>}
          <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          {children}
        </div>
        {split && (visual || <img src={image} alt="" width={1440} height={960} fetchPriority="high" className="interior-masthead__photo w-full object-cover" />)}
      </div>
    </header>
  );
}

export function EditorialBody({ content }: { content?: EditorialContent }) {
  const sections = content?.sections?.flatMap(({ heading, paragraphs, items, links }) => {
    const text = paragraphs?.filter((value) => value.trim()) ?? [];
    const list = items?.filter((value) => value.trim()) ?? [];
    const sources = links?.filter(({ label, href }) => label.trim() && href.startsWith('https://')) ?? [];
    return text.length || list.length || sources.length ? [{ heading, text, list, sources }] : [];
  }) ?? [];
  const faqs = content?.faqs?.filter(({ question, answer }) => question.trim() && answer.trim()) ?? [];

  if (!sections.length && !faqs.length) return null;

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-6 py-14">
      {sections.map(({ heading, text, list, sources }) => (
        <section key={heading} className="max-w-3xl border-t border-slate-200 pt-6">
          <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">{heading}</h2>
          {text.map((value) => <p key={value} className="mt-4 leading-relaxed text-slate-700">{value}</p>)}
          {list.length > 0 && <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">{list.map((value) => <li key={value}>{value}</li>)}</ul>}
          {sources.length > 0 && <ul className="mt-4 space-y-2">
            {sources.map(({ label, href }) => <li key={href}><a href={href} className="font-semibold text-purple-800 underline">{label}</a></li>)}
          </ul>}
        </section>
      ))}
      {faqs.length > 0 && (
        <section className="max-w-3xl">
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
          {faqs.map(({ question, answer }) => (
            <details key={question} className="border-t border-slate-200 py-4">
              <summary className="cursor-pointer font-semibold">{question}</summary>
              <p className="pt-3 leading-relaxed text-slate-700">{answer}</p>
            </details>
          ))}
        </section>
      )}
    </div>
  );
}

export function EditorialLinks({ heading, links }: { heading: string; links: { label: string; to: string }[] }) {
  if (!links.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <h2 className="text-2xl font-bold sm:text-3xl">{heading}</h2>
      <ul className="mt-5 grid gap-x-12 md:grid-cols-2">
        {links.map(({ label, to }) => (
          <li key={to} className="border-t border-slate-200">
            <Link to={to} className="flex min-h-14 items-center justify-between gap-4 py-3 font-semibold text-purple-800 hover:underline">
              {label}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EditorialAction({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#CBEA00] px-5 py-3 font-semibold text-slate-950 hover:brightness-95">
      {children}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
    </Link>
  );
}
