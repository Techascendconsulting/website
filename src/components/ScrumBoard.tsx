import { useState } from 'react';
import { ArrowRight, GitPullRequest, RotateCcw } from 'lucide-react';
import { creativeAssets } from '../content/creativeAssets';

const stages = ['To do', 'In progress', 'In review', 'Done'];

export default function ScrumBoard({ showPhoto = true }: { showPhoto?: boolean }) {
  const [stage, setStage] = useState(0);
  const done = stage === stages.length - 1;

  return (
    <figure className="scrum-visual">
      {showPhoto && <div className="scrum-visual__photo">
        <img src={creativeAssets.scrum} alt="Development team discussing work at a physical Scrum board" width={1440} height={960} loading="lazy" />
      </div>}
      <div className="scrum-visual__board">
        <div className="scrum-visual__heading">
          <p><GitPullRequest size={18} aria-hidden="true" /> Sprint board</p>
          <span>Illustrative example</span>
        </div>
        <ol aria-label="Sample sprint stages" className="sprint-columns">
          {stages.map((name, index) => (
            <li key={name} data-active={index === stage}>
              <h3>{name}</h3>
              {index === stage && <p key={stage} className="sprint-story">Improve order status messages</p>}
            </li>
          ))}
        </ol>
        <div className="scrum-controls">
          <p aria-live="polite">Current stage: <strong>{stages[stage]}</strong></p>
          <button type="button" onClick={() => setStage(done ? 0 : stage + 1)}>
            {done ? 'Restart example' : 'Advance sample story'}
            {done ? <RotateCcw size={16} aria-hidden="true" /> : <ArrowRight size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </figure>
  );
}
