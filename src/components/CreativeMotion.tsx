import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { creativeAssets } from '../content/creativeAssets';

export function CreativeMotion() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (isIntersecting) {
          target.classList.add('has-arrived');
          observer.unobserve(target);
        }
      }
    }, { threshold: 0.13 });
    document.querySelectorAll('main [data-reveal], main > section > div, main > section > header').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}

export function HeroMotion() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="signal-film" data-paused={paused}>
      <img className="signal-film__image" src={creativeAssets.scrum} alt="A development team planning work at a Scrum board"
        width={1440} height={960} fetchPriority="high" />
      <div className="signal-film__edge" aria-hidden="true" />
      <div className="signal-film__signals" aria-hidden="true"><i /><i /><i /></div>
      <div className="signal-film__coordinates" aria-hidden="true"><span /><span /><span /></div>
      <button type="button" className="film-control" aria-label={paused ? 'Play hero motion' : 'Pause hero motion'} onClick={() => setPaused((value) => !value)}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      </button>
    </div>
  );
}
