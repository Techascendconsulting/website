import { useState, type CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import ScrumBoard from './ScrumBoard';

const models = {
  'business-analysis': { heading: 'From a business need to a testable decision', steps: [
    ['Business need', 'Start with the problem stakeholders are trying to fix.'],
    ['Requirements', 'Capture what must change, including rules and exceptions.'],
    ['Acceptance criteria', 'Agree how the team will recognise an acceptable outcome.'],
  ] },
  'business-transformation': { heading: 'A view of the operating transition', steps: [
    ['Today', 'Find where accountability and hand-offs break down.'],
    ['Transition', 'Sequence changes around teams, dependencies and readiness.'],
    ['Target state', 'Agree who owns the work and how progress will be measured.'],
  ] },
  'business-process-improvement': { heading: 'From fragmented to streamlined work', steps: [
    ['Fragmented', 'Requests are checked repeatedly and passed between teams.'],
    ['Simplified', 'A clear intake and owner route standard and exceptional work.'],
    ['Measured', 'Compare wait time, repeat handling and quality with the baseline.'],
  ] },
  'digital-transformation': { heading: 'Connecting processes, systems and data', steps: [
    ['Service need', 'Identify what the customer or operational team needs.'],
    ['Connected systems', 'Agree record ownership, interfaces and how exceptions move.'],
    ['Operational readiness', 'Check migration, fallback and the handover to support.'],
  ] },
  'ai-and-intelligent-automation': { heading: 'An assisted workflow with accountable decisions', steps: [
    ['Intake', 'Gather incoming evidence and check for missing information.'],
    ['Automation', 'Use rules or AI assistance to classify, summarise or route work.'],
    ['Human review', 'An authorised reviewer verifies outputs and owns the decision.'],
  ] },
};

type Model = keyof typeof models;

export default function ServiceVisual({ slug }: { slug: string }) {
  const [active, setActive] = useState(0);
  if (slug === 'product-and-delivery-consulting') return <ScrumBoard />;
  if (!Object.prototype.hasOwnProperty.call(models, slug)) return null;

  const model = models[slug as Model];
  return (
    <figure className="service-visual" data-model={slug}>
      <figcaption><span>Illustrative example</span><strong>{model.heading}</strong></figcaption>
      <div className="relative" style={{ '--flow-progress': active / (model.steps.length - 1) } as CSSProperties}>
      <div className="service-flow__track" aria-hidden="true" />
      <ol className="service-flow">
        {model.steps.map(([label], index) => (
          <li key={label}>
            <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
              <span aria-hidden="true">0{index + 1}</span>{label}<ArrowRight size={14} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
      </div>
      <p className="service-flow__detail" aria-live="polite" key={active}>{model.steps[active][1]}</p>
    </figure>
  );
}
