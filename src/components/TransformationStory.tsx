import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ClipboardCheck, GitBranch, UsersRound } from 'lucide-react';
import type { ConsultingDetail } from '../content/consulting';

const stages = ['Today', 'Transition', 'Target state'];
const lanes = [
  { title: 'Ownership', Icon: UsersRound, labels: ['Split accountability', 'Agree decision rights', 'Named owners'] },
  { title: 'Hand-offs', Icon: GitBranch, labels: ['Duplicated checks', 'Sequence dependencies', 'Clear hand-offs'] },
  { title: 'Measures', Icon: ClipboardCheck, labels: ['Benefits unowned', 'Agree a baseline', 'Adoption reviews'] },
];
const placements = [
  [[7, 6], [53, 32], [19, 62]],
  [[6, 5], [29, 34], [52, 63]],
  [[28, 3], [28, 35], [28, 67]],
];

export default function TransformationStory({ approach }: { approach: ConsultingDetail['approach'] }) {
  const story = useRef<HTMLDivElement>(null);
  const chapters = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: story, offset: ['start center', 'end end'] });
  const trace = useTransform(scrollYProgress, [0, 1], [.05, 1]);

  return (
    <div className="bt-story" ref={story}>
      <div className="bt-story__sticky">
        <figure className="bt-board" data-stage={active}>
          <figcaption>A view of the operating transition</figcaption>
          <div className="bt-board__diagram" aria-hidden="true">
            <motion.i className="bt-board__trace" style={{ scaleY: reduced ? 1 : trace }} />
            {lanes.map(({ title, labels, Icon }, index) => {
              const [left, top] = placements[active][index];
              return (
                <motion.div className="bt-board__node" key={title} initial={false} animate={{ left: `${left}%`, top: `${top}%` }}
                  transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 110, damping: 18 }}>
                  <Icon size={19} />
                  <div><strong>{title}</strong><span>{labels[active]}</span></div>
                </motion.div>
              );
            })}
          </div>
          <div className="bt-board__controls" role="group" aria-label="Explore the operating transition">
            {stages.map((label, index) => (
              <button key={label} type="button" aria-pressed={active === index} onClick={() => {
                setActive(index);
                chapters.current[index]?.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' });
              }}>{label}</button>
            ))}
          </div>
        </figure>
      </div>
      <div className="bt-story__chapters">
        {approach.map(({ title, detail }, index) => (
          <motion.article key={title} ref={(node) => { chapters.current[index] = node; }}
            onViewportEnter={() => setActive(index)} viewport={{ margin: '-37% 0px -37% 0px' }}>
            <p className="bt-story__label">{stages[index]}</p>
            <h3>{title}</h3>
            <p>{detail}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
