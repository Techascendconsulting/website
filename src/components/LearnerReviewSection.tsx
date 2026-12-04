import { useId, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { learnerThemes, reviewsPath, trustpilotProfile, type LearnerThemeId } from '../content/reviews';
import './learner-reviews.css';

export function TrustpilotProfileLink({ className = 'learner-reviews__link', label = 'Read the original reviews on Trustpilot' }: { className?: string; label?: string }) {
  return <a className={className} href={trustpilotProfile}>{label} <ArrowUpRight size={18} aria-hidden="true" /></a>;
}

export function LearnerThemeExplorer() {
  const [selected, setSelected] = useState(0);
  const theme = learnerThemes[selected];
  function move(delta: number) {
    setSelected((current) => (current + delta + learnerThemes.length) % learnerThemes.length);
  }

  return <div className="learner-reviews__explorer">
    <div className="learner-reviews__controls">
      <span>Recurring themes</span>
      <div>
        <button type="button" onClick={() => move(-1)} aria-label="Previous review theme"><ArrowLeft size={19} aria-hidden="true" /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next review theme"><ArrowRight size={19} aria-hidden="true" /></button>
      </div>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <article className="learner-reviews__theme" key={theme.id}>
        <p className="learner-reviews__question">{theme.question}</p>
        <h3>{theme.title}</h3>
        <p>{theme.detail}</p>
        <p className="learner-reviews__progress">Theme {selected + 1} of {learnerThemes.length}</p>
      </article>
    </div>
    <TrustpilotProfileLink />
  </div>;
}

export default function LearnerReviewSection({ title, themeId }: { title: string; themeId: LearnerThemeId }) {
  const id = useId();
  const theme = learnerThemes.find((item) => item.id === themeId);
  if (!theme) return null;
  return <section className="learner-reviews learner-reviews--context" aria-labelledby={id}>
    <div className="creative-wrap learner-reviews__split">
      <div><p className="learner-reviews__eyebrow">Student experiences</p><h2 id={id}>{title}</h2></div>
      <div>
        <p>{theme.detail}</p>
        <div className="learner-reviews__actions">
          <Link className="learner-reviews__button" to={reviewsPath}>Explore student experiences <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <TrustpilotProfileLink />
        </div>
      </div>
    </div>
  </section>;
}
