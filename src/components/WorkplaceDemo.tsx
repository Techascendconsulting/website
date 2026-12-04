import { useState } from 'react';
import { ArrowRight, Headphones, NotebookPen } from 'lucide-react';

const perspectives = [
  {
    label: 'Shadow Ben',
    title: 'Hear the different priorities.',
    detail: 'Ben asks each team where the delays occur and which checks they need to keep.',
    note: '“Which approvals slow the work down, and what risk does each check manage?”',
    Icon: Headphones,
  },
  {
    label: 'Try your own analysis',
    title: 'Decide what to investigate.',
    detail: 'Think about what you would need to find out before you recommend changing the process.',
    note: '“Do the delays come from the checks themselves or from waiting for someone to review a request?”',
    Icon: NotebookPen,
  },
];

export default function WorkplaceDemo() {
  const [selected, setSelected] = useState(0);
  const { title, detail, note, Icon } = perspectives[selected];

  return (
    <div className="workxp-demo">
      <p className="workxp-demo__label">Illustrative workplace scenario</p>
      <h3>Two teams disagree on approvals.</h3>
      <div className="workxp-demo__voices">
        <p><strong>Sales</strong>“We need to approve requests faster.”</p>
        <p><strong>Operations</strong>“We still need to catch mistakes.”</p>
      </div>
      <div className="workxp-demo__controls" role="group" aria-label="Choose a perspective">
        {perspectives.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {label}<ArrowRight size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="workxp-demo__response" aria-live="polite">
        <div key={selected} className="workxp-demo__response-inner">
          <Icon size={24} aria-hidden="true" />
          <div><h4>{title}</h4><p>{detail}</p><blockquote>{note}</blockquote></div>
        </div>
      </div>
    </div>
  );
}
