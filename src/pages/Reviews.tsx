import { baWorkXpUrl } from '../content/baWorkXp';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/InteriorEditorial';
import { TrustpilotProfileLink } from '../components/LearnerReviewSection';
import { reviewsPath } from '../content/reviews';
import { careerTransitionPath } from '../content/careerTransition';

export default function Reviews({ preview = false }: { preview?: boolean }) {
  return <main className="learner-reviews pt-20">
    <Breadcrumbs current={preview ? 'Homepage reviews preview' : 'Reviews and Student Experiences'} parents={preview ? [{ label: 'Reviews', to: reviewsPath }] : undefined} />
    <section className="learner-reviews__hero">
      <div className="creative-wrap learner-reviews__split">
        <div>
          <p className="learner-reviews__eyebrow">{preview ? 'Proposed homepage presentation' : 'Reviews and Student Experiences'}</p>
          <h1>{preview ? 'What students say about their training.' : 'Don’t just take our word for it.'}</h1>
          <p>{preview ? 'An isolated preview for review and approval.' : 'Discover what our learners say about their experience with Tech Ascend and BA WorkXP, from developing practical business analysis skills to gaining a deeper understanding of the workplace.'}</p>
        </div>
        <aside className="learner-reviews__source" id="student-review-summaries" aria-label="Independent review source">
          <p className="learner-reviews__eyebrow">Independent reviews</p>
          <h2>Tech Ascend on Trustpilot</h2>
          <TrustpilotProfileLink className="learner-reviews__button" />
        </aside>
      </div>
    </section>
    {!preview && <section className="learner-reviews__next">
      <div className="creative-wrap learner-reviews__split">
        <div><h2>Explore what training could look like for you.</h2><p>Learners bring different experience and goals. Explore the practical training and workplace experience available through BA WorkXP.</p></div>
        <div>
          <Link className="learner-reviews__button" to="/apply?interest=ba-workxp">Register your interest <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <ul>{[
            ['Discover BA WorkXP', baWorkXpUrl],
            ['Explore our business analysis training', '/professional-development'],
            ['Start your career transition', careerTransitionPath],
          ].map(([label, path]) => <li key={path}><Link className="learner-reviews__link" to={path}>{label} <ArrowUpRight size={17} aria-hidden="true" /></Link></li>)}</ul>
        </div>
      </div>
    </section>}
  </main>;
}
