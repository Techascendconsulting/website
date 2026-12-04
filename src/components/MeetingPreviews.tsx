import { useState } from 'react';
import benAndSarah from '../assets/ba-workxp/ben-sarah-meeting.jpg';
import benAndGroup from '../assets/ba-workxp/ben-group-meeting.jpg';

const meetingPreviews = [
  { title: 'Ben and Sarah', image: benAndSarah, alt: 'Ben and Sarah’s participant tiles in a BA WorkXP meeting', width: 520, height: 268, context: 'See Ben and Sarah in a one-to-one conversation.' },
  { title: 'Group meeting', image: benAndGroup, alt: 'Ben and other participants in a BA WorkXP group meeting', width: 620, height: 266, context: 'See Ben alongside colleagues from across the organisation.' },
];

export default function MeetingPreviews({ className = '', showContext = false }: { className?: string; showContext?: boolean }) {
  const [selected, setSelected] = useState(0);
  const meeting = meetingPreviews[selected];

  return (
    <figure className={`product-brand product-window ${className}`}>
      <figcaption className="product-window__bar"><span aria-hidden="true">● ● ●</span><span>Inside BA WorkXP · Meeting previews</span></figcaption>
      <div className="product-window__viewport" aria-live="polite">
        <img key={meeting.image} src={meeting.image} alt={meeting.alt} width={meeting.width} height={meeting.height} loading="lazy" />
      </div>
      {showContext && <p className="workxp-meetings__caption" aria-live="polite"><span key={meeting.title}>{meeting.context}</span></p>}
      <div className="product-window__controls" role="group" aria-label="Choose a BA WorkXP meeting preview">
        {meetingPreviews.map(({ title }, index) => (
          <button key={title} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{title}</button>
        ))}
      </div>
    </figure>
  );
}
