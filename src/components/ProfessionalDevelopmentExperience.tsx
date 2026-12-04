import LearnerReviewSection from './LearnerReviewSection';
import { careerTransitionPath } from '../content/careerTransition';
import { skillsAssessmentPath } from '../content/skillsAssessment';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, BookOpen, Compass, MessagesSquare, Pause, Play, Target, Workflow } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import MeetingPreviews from './MeetingPreviews';
import { analysisScenes } from '../content/creativeAssets';
import { programmes } from '../content/editorial';
import '../pages/professional-development.css';

const stages = [
  { label: 'Training', title: 'Build on your existing training', detail: 'Develop a deeper understanding of business analysis and learn how to apply the knowledge you have already acquired.', tags: ['Process maps', 'Requirements', 'Options'], Icon: BookOpen },
  { label: 'Workplace expectations', title: 'Experience the working environment', detail: 'Gain exposure to realistic organisational challenges, stakeholder expectations and the complexities of delivering business change.', tags: ['Different priorities', 'Missing evidence', 'Unclear scope'], Icon: MessagesSquare },
  { label: 'Practical capability', title: 'Develop practical business analysis skills', detail: 'Learn how to investigate problems, facilitate stakeholder conversations, analyse business needs and contribute to project delivery.', tags: ['Investigate', 'Evaluate', 'Explain'], Icon: Compass },
  { label: 'Confidence', title: 'Become more confident in your abilities', detail: 'Develop the practical understanding and confidence to discuss your work during interviews and perform the role when you secure a position.', tags: ['Own a decision', 'Explain a trade-off', 'Handle change'], Icon: Target },
];

const examples = [
  {
    label: 'Conflicting priorities',
    question: '“Sales needs faster approvals. Operations needs more checks.”',
    choices: [
      { label: 'Ask what each team needs to protect', response: 'That can reveal where the priorities overlap. Both teams might support faster handling of low-risk requests.' },
      { label: 'Recommend faster approvals', response: 'That addresses speed. Before recommending it, find out which checks help prevent costly mistakes.' },
    ],
  },
  {
    label: 'An unclear brief',
    question: '“We need a new system. The current one is too slow.”',
    choices: [
      { label: 'Find where work gets held up', response: 'Trace a recent request. Waiting for approval and slow software can feel similar to users but point to different solutions.' },
      { label: 'Compare replacement systems', response: 'A comparison can help once you know what causes the delays and what the replacement needs to improve.' },
    ],
  },
];

function TrainingIntroduction() {
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ['start 95%', 'center 45%'] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.13, 1]);
  const imageInset = useTransform(scrollYProgress, [0, 1], ['inset(8% 12% 8% 12% round 2rem)', 'inset(0% 0% 0% 0% round 1rem)']);
  const connection = useTransform(scrollYProgress, [0.28, 0.85], [0, 1]);
  const firstNote = useTransform(scrollYProgress, [0.22, 0.7], [34, 0]);
  const secondNote = useTransform(scrollYProgress, [0.38, 0.95], [-34, 0]);

  return (
    <section className="pd-training pd-training--visual" id="pd-experience" aria-labelledby="pd-training-title" ref={section}>
      <figure className="pd-training-figure">
        <motion.div className="pd-training-photo" style={reduced ? undefined : { clipPath: imageInset }}>
          <motion.img src={analysisScenes[1].src} alt={analysisScenes[1].alt} width={1200} height={675}
            loading="lazy" style={reduced ? undefined : { scale: imageScale }} />
        </motion.div>
        <div className="pd-training-overlay" aria-hidden="true">
          <motion.span className="pd-training-note pd-training-note--first" style={reduced ? undefined : { x: firstNote }}>
            <Workflow size={18} /> Map the process
          </motion.span>
          <motion.i style={reduced ? undefined : { scaleX: connection }} />
          <motion.span className="pd-training-note pd-training-note--second" style={reduced ? undefined : { x: secondNote }}>
            <MessagesSquare size={18} /> Understand the business need
          </motion.span>
        </div>
      </figure>
      <div>
        <h2 id="pd-training-title">Going beyond traditional business analysis training</h2>
        <p>Knowing how to create a process map, document requirements or write user stories does not necessarily mean you know how to perform the role of a business analyst.</p>
        <p>Our training goes beyond teaching individual techniques and concepts. We help you understand how to apply your knowledge throughout a business change project, work with stakeholders, investigate business problems and independently carry out business analysis activities.</p>
        <h3>From knowledge to practical capability</h3>
      </div>
    </section>
  );
}

function StudioStory() {
  const story = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: story, offset: ['start start', 'end end'] });
  const angle = useTransform(scrollYProgress, [0, 1], [-24, 78]);
  const sweep = useTransform(scrollYProgress, [0, 1], [0.07, 1]);
  const [stage, setStage] = useState(0);
  return (
    <section className="pd-studio" aria-label="From training to workplace judgement">
      <div className="pd-story" ref={story}>
        <div className="pd-sticky" aria-hidden="true">
          <motion.div className="pd-orbit" style={{ rotate: reduced ? 0 : angle }}>
            <i /><i /><i />
          </motion.div>
          <motion.div className="pd-track" style={{ scaleY: reduced ? 1 : sweep }} />
          <AnimatePresence initial={false} mode="popLayout">
            {stages.slice(stage, stage + 1).map(({ label, tags, Icon }) => (
              <motion.div key={label} className="pd-diagram" initial={reduced ? false : { rotateX: -34, y: 45, opacity: 0 }}
                animate={{ rotateX: 0, y: 0, opacity: 1 }} exit={reduced ? undefined : { rotateX: 25, y: -35, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.42 }}>
                <div className="pd-diagram-core"><Icon size={38} /><strong>{label}</strong></div>
                {tags.map((tag) => <span key={tag}>{tag}</span>)}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="pd-chapters">
          {stages.map(({ label, title, detail, Icon }, index) => (
            <motion.article key={label} onViewportEnter={() => setStage(index)} viewport={{ margin: '-38% 0px -38% 0px' }}>
              <div className="pd-kicker"><Icon size={18} aria-hidden="true" />{label}</div>
              <h2>{title}</h2><p>{detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BriefingStory() {
  const [example, setExample] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const brief = examples[example];
  return (
    <section className="pd-briefing" aria-labelledby="pd-brief-title">
      <div className="pd-brief-intro">
        <div className="pd-kicker"><MessagesSquare size={18} aria-hidden="true" /> Illustrative workplace exercise</div>
        <h2 id="pd-brief-title">What would you ask first?</h2>
        <p>Choose a situation, then decide how you’d respond.</p>
      </div>
      <div className="pd-console">
        <div className="pd-brief-options" role="group" aria-label="Choose a workplace situation">
          {examples.map(({ label }, index) => <button key={label} type="button" aria-pressed={example === index}
            onClick={() => { setExample(index); setChoice(null); }}>{label}</button>)}
        </div>
        <AnimatePresence initial={false} mode="wait">
          <motion.div key={example} className="pd-console-body" initial={reduced ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}>
            <p className="pd-quote">{brief.question}</p>
            <div className="pd-choices" role="group" aria-label="Choose your response">
              {brief.choices.map(({ label }, index) => <button key={label} type="button" aria-pressed={choice === index} onClick={() => setChoice(index)}>
                {label}<ArrowUpRight size={19} aria-hidden="true" />
              </button>)}
            </div>
            <div className="pd-response" aria-live="polite">
              {choice !== null && <motion.p key={choice} initial={reduced ? false : { scaleX: 0.9, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}>{brief.choices[choice].response}</motion.p>}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="pd-ledger">
        {stages.map(({ label, title, detail }) => <article key={label}><div className="pd-kicker">{label}</div><h3>{title}</h3><p>{detail}</p></article>)}
      </div>
    </section>
  );
}

export default function ProfessionalDevelopmentExperience({ corporate = false }: { corporate?: boolean }) {
  const [params] = useSearchParams();
  const [photosPaused, setPhotosPaused] = useState(false);
  const briefing = !corporate && params.get('concept') === 'briefing';
  const Container = corporate ? 'div' : 'main';
  return (
    <Container className={corporate ? 'pd-page' : 'pd-page pt-20'} data-concept={briefing ? 'briefing' : 'studio'}>
      {!corporate && <div className="pd-review" aria-label="Professional Development concepts">
        <span>Professional Development</span>
        <div><Link to="?concept=studio" aria-current={!briefing ? 'page' : undefined}>Scroll story</Link>
          <Link to="?concept=briefing" aria-current={briefing ? 'page' : undefined}>Interactive briefing</Link></div>
      </div>}
      <section className="pd-opening" aria-labelledby="pd-title">
        <div className="pd-opening-art" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="pd-opening-content">
          {corporate ? (
            <>
              <p className="pd-kicker">Talent. Consulting. Technology.</p>
              <h1 id="pd-title">Building tech talent. <em>Accelerating business growth.</em></h1>
              <p className="pd-intro">Tech Ascend Consulting is a talent development and business technology consultancy. We develop workplace-ready professionals through practical project experience. Our proposed volunteer programme would give aspiring business analysts the opportunity to contribute to projects for organisations. We help businesses access specialist expertise, improve operational efficiency and deliver technology-enabled transformation.</p>
              <div className="pd-corporate-actions">
                <Link className="pd-action" to="/contact">Work with us</Link>
                <Link className="pd-action pd-action--outline" to="/professional-development">Explore our professional development</Link>
                <Link className="pd-action pd-action--outline" to="/services">Explore consulting services</Link>
              </div>
            </>
          ) : (
            <>
              <p className="pd-kicker">BA WorkXP <span /> Business analysis training and workplace experience</p>
              <h1 id="pd-title">Experience the BA workplace <em>before you land your first BA job.</em></h1>
              <p className="pd-intro">Through BA WorkXP, we provide practical business analysis training that goes beyond theory. Experience what it is like to work as a business analyst, develop your practical skills and build the confidence to perform the role independently. Prepare to pursue your first BA job and show what you can do in interviews.</p>
              <a className="pd-action" href="#pd-experience">Explore our BA training programme <ArrowDown size={18} aria-hidden="true" /></a>
            </>
          )}
        </div>
        <div className="pd-photo-stack" data-paused={photosPaused}>
          {analysisScenes.map(({ src, alt }, index) => <img key={src} src={src} alt={alt} fetchPriority={index === 0 ? 'high' : 'auto'} />)}
          <button className="pd-photo-control" type="button"
            aria-label={photosPaused ? 'Play hero images' : 'Pause hero images'} onClick={() => setPhotosPaused(!photosPaused)}>
            {photosPaused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
          </button>
        </div>
        <div className="pd-floating-note" aria-hidden="true"><MessagesSquare size={19} /><span>{briefing ? '“Can we agree what problem we’re solving?”' : '“What would you recommend, and why?”'}</span></div>
      </section>
      <TrainingIntroduction />
      {briefing ? <BriefingStory /> : <StudioStory />}
      <section className="pd-discover" aria-labelledby="pd-discover-title">
        <h2 id="pd-discover-title">Introducing BA WorkXP</h2>
        <h3>A different way to train as a business analyst.</h3>
        <p>BA WorkXP is Tech Ascend’s flagship business analysis training and workplace experience platform, designed to bridge the gap between traditional training and professional practice.</p>
        <p>Rather than simply completing assigned tasks or participating in group projects, you shadow an experienced business analyst and independently carry out your own business analysis activities within a realistic organisational project.</p>
        <p>With structured training, practical exposure and expert guidance, you develop an understanding of what business analysts do, why they do it and how to perform the role yourself.</p>
        <MeetingPreviews className="pd-meeting-preview" />
        <div className="pd-next">
          <Link className="pd-action" to="/ba-workxp">Discover BA WorkXP <ArrowUpRight size={18} aria-hidden="true" /></Link>
          {programmes.filter(({ to }) => to !== '/ba-workxp').map(({ to, label }) => <Link key={to} to={to}>{label}</Link>)}
        </div>
      </section>
      <section className="pd-training pd-audience" id={corporate ? undefined : "career-transition"} aria-labelledby="pd-audience-title">
        <h2 id="pd-audience-title">Who is our training designed for?</h2>
        {!corporate && <p><strong>Your next career starts with the right experience.</strong> We help aspiring business analysts develop the practical experience, workplace understanding and confidence they need to pursue a business analyst career.</p>}
        <ul>
          <li>Aspiring business analysts who have completed traditional BA training but lack practical experience.</li>
          <li>Professionals struggling to translate their business analysis knowledge into workplace capabilities.</li>
          <li>Individuals attending interviews but struggling to demonstrate their practical understanding of the role.</li>
          <li>Aspiring business analysts who want to feel better prepared for the responsibilities of their first BA job.</li>
          {!corporate && <li>Career changers who want to understand how their previous experience and transferable skills apply to business analysis.</li>}
        </ul>
        {!corporate && <>
          <p>You can start by identifying your skills gaps, exploring how your experience transfers, or building practical capability through BA WorkXP. Choose the support that fits where you are now.</p>
          <div className="pd-next">
            <Link to={careerTransitionPath}>Explore Career Transition <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link to={skillsAssessmentPath}>Identify your skills gaps <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link to="/careers">Explore future career opportunities <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </>}
      </section>
    {!corporate && <LearnerReviewSection title="What learners say about the support they received" themeId="mentorship" />}
      <section className="pd-training pd-close" aria-labelledby="pd-close-title">
        <h2 id="pd-close-title">Prepare for more than just the interview.</h2>
        <p>Our aim is not simply to help you prepare for a business analyst interview. It is to help you develop the practical capabilities you will need when you get the job.</p>
        {!corporate && <p>Career readiness means being able to explain your analysis in an interview and apply it at work. Separate volunteer opportunities may let suitable participants contribute to genuine organisational projects, subject to availability and agreed participation arrangements. Programme submissions are currently closed.</p>}
        <div className="pd-next">
          <Link className="pd-action" to="/ba-workxp">Explore BA WorkXP <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link to="/business-analysis-volunteer-programme">Explore the Business Analysis Volunteer Programme <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link to="/apply?interest=ba-workxp">Register your interest <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </Container>
  );
}
