import { ArrowUpRight } from 'lucide-react';
import { trustpilotProfile } from '../content/reviews';
import './learner-reviews.css';

export function TrustpilotProfileLink({ className = 'learner-reviews__link', label = 'Read our reviews on Trustpilot' }: { className?: string; label?: string }) {
  return <a className={className} href={trustpilotProfile}>{label} <ArrowUpRight size={18} aria-hidden="true" /></a>;
}

export default function LearnerReviewSection() {
  return <section className="learner-reviews learner-reviews--context" aria-label="Independent reviews">
    <div className="creative-wrap">
      <TrustpilotProfileLink className="learner-reviews__button" />
    </div>
  </section>;
}
