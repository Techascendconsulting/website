import { ArrowDown, ArrowUpRight, Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/InteriorEditorial';
import { LearnerThemeExplorer, TrustpilotProfileLink } from '../components/LearnerReviewSection';
import TrustBox from '../components/TrustBox';
import { learnerAccounts, reviewsPath } from '../content/reviews';
import { careerTransitionPath } from '../content/careerTransition';

function StudentReviewList() {
  const viewport = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const list = viewport.current;
    if (!list || !playing) return;

    const timer = window.setInterval(() => {
      if (document.hidden || list.matches(':hover, :focus-within')) return;
      if (list.scrollTop >= list.scrollHeight - list.clientHeight - 1) {
        list.scrollTop = 0;
      } else {
        list.scrollTop += 1;
      }
    }, 40);
    return () => window.clearInterval(timer);
  }, [playing]);

  return <>
    <div className="learner-reviews__feed-controls">
      <button type="button" onClick={() => setPlaying(!playing)} aria-controls="student-review-feed">
        {playing ? 'Pause scrolling' : 'Play scrolling'}
      </button>
    </div>
    <div className="learner-reviews__feed" id="student-review-feed" ref={viewport} tabIndex={0} role="region" aria-label="Scroll through student reviews">
      <ul className="learner-reviews__accounts-list">
        {learnerAccounts.map(({ reviewer, rating, heading, summary }) => <li key={reviewer}>
          <div className="learner-reviews__rating" role="img" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, index) => <Star key={index} size={17} fill={index < rating ? 'currentColor' : 'none'} aria-hidden="true" />)}
          </div>
          <h3>{heading}</h3>
          <p>{summary}</p>
          <p className="learner-reviews__byline">Review by {reviewer}</p>
        </li>)}
      </ul>
    </div>
  </>;
}

export default function Reviews({ preview = false }: { preview?: boolean }) {
  return <main className="learner-reviews pt-20">
    <Breadcrumbs current={preview ? 'Homepage reviews preview' : 'Reviews and Student Experiences'} parents={preview ? [{ label: 'Reviews', to: reviewsPath }] : undefined} />
    <section className="learner-reviews__hero">
      <div className="creative-wrap learner-reviews__split">
        <div>
          <p className="learner-reviews__eyebrow">{preview ? 'Proposed homepage presentation' : 'Reviews and Student Experiences'}</p>
          <h1>{preview ? 'What students say about their training.' : 'Don’t just take our word for it.'}</h1>
          <p>{preview ? 'An isolated preview for review and approval.' : 'Discover what our learners say about their experience with Tech Ascend and BA WorkXP, from developing practical business analysis skills to gaining a deeper understanding of the workplace.'}</p>
          <div className="learner-reviews__actions">
            <TrustpilotProfileLink className="learner-reviews__button" label="View reviews and rating on Trustpilot" />
            <a className="learner-reviews__link" href={preview ? "#learner-themes" : "#student-review-summaries"}>{preview ? "Explore the themes" : "Read student experiences"} <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <aside className="learner-reviews__source" aria-label="Independent review source">
          <p className="learner-reviews__eyebrow">Independent reviews</p>
          <h2>Tech Ascend on Trustpilot</h2>
          <p>Read the full student accounts and check the current rating and review count on our public profile.</p>
          <TrustpilotProfileLink label="Visit our Trustpilot profile" />
          {!preview && <TrustBox />}
        </aside>
      </div>
    </section>
    {!preview && <section className="learner-reviews__accounts" id="student-review-summaries" aria-labelledby="review-accounts-title">
      <div className="creative-wrap">
        <h2 id="review-accounts-title">Student experiences, in brief</h2>
        <p>These are our summaries of individual reviews. You can find the full wording and ratings on Trustpilot.</p>
        <StudentReviewList />
        <TrustpilotProfileLink className="learner-reviews__button" label="Read more on Trustpilot" />
      </div>
    </section>}
    <section className="creative-wrap learner-reviews__block learner-reviews__split" id="learner-themes">
      <header>
        <h2>What learners highlight</h2>
        <p>These editorial summaries reflect recurring themes in public feedback about training. Follow the Trustpilot link to read students’ own words.</p>
      </header>
      <LearnerThemeExplorer />
    </section>
    {!preview && <section className="learner-reviews__next">
      <div className="creative-wrap learner-reviews__split">
        <div><h2>Explore what training could look like for you.</h2><p>Learners bring different experience and goals. Explore the practical training and workplace experience available through BA WorkXP.</p></div>
        <div>
          <Link className="learner-reviews__button" to="/apply?interest=ba-workxp">Register your interest <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <ul>{[
            ['Discover BA WorkXP', '/ba-workxp'],
            ['Explore our business analysis training', '/professional-development'],
            ['Start your career transition', careerTransitionPath],
          ].map(([label, path]) => <li key={path}><Link className="learner-reviews__link" to={path}>{label} <ArrowUpRight size={17} aria-hidden="true" /></Link></li>)}</ul>
        </div>
      </div>
    </section>}
  </main>;
}
