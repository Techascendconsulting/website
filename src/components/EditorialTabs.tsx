import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

type TabItem = { label: string; content: ReactNode };

export default function EditorialTabs({ items, labelledBy, orientation = 'vertical' }: {
  items: TabItem[];
  labelledBy: string;
  orientation?: 'horizontal' | 'vertical';
}) {
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const vertical = orientation === 'vertical';

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    const next = ({
      [vertical ? 'ArrowUp' : 'ArrowLeft']: index === 0 ? last : index - 1,
      [vertical ? 'ArrowDown' : 'ArrowRight']: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    } as Record<string, number | undefined>)[event.key];

    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className={`grid gap-6 ${vertical ? 'lg:grid-cols-[2fr_3fr] lg:gap-12' : 'min-w-0'}`}>
      <div role="tablist" aria-labelledby={labelledBy} aria-orientation={orientation} className={`self-start border-t border-purple-200 ${vertical ? '' : 'flex flex-wrap'}`}>
        {items.map(({ label }, index) => (
          <button key={label} ref={(element) => { buttons.current[index] = element; }}
            type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-panel-${index}`}
            aria-selected={active === index} tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={(event) => navigate(event, index)}
            className={`grid ${vertical ? 'w-full' : 'flex-1 basis-[12rem]'} grid-cols-[2rem_1fr] gap-3 border-b border-purple-200 px-4 py-4 text-left font-semibold focus-visible:relative ${active === index ? 'bg-[#28153f] text-white' : 'hover:bg-purple-100'}`}>
            <span aria-hidden="true" className={`tabular-nums ${active === index ? 'text-lime-300' : 'text-purple-800'}`}>{String(index + 1).padStart(2, '0')}.</span>
            {label}
          </button>
        ))}
      </div>
      {items.map(({ label, content }, index) => (
        <div key={label} id={`${id}-panel-${index}`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} tabIndex={0}>
          {active === index && content}
        </div>
      ))}
    </div>
  );
}
