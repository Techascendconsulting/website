import { useEffect, useRef, useState } from 'react';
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

export function MotionFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function update(event: MediaQueryListEvent) { setReduced(event.matches); }
    preference.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    if (video.current) observer.observe(video.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (visible && !reduced && !paused) void video.current?.play().catch(() => setPaused(true));
    else video.current?.pause();
  }, [visible, reduced, paused]);

  return (
    <div className="signal-film">
      <video ref={video} className="signal-film__video" muted playsInline loop preload="none" poster={creativeAssets.lead}
        src={visible && !reduced ? creativeAssets.reel : undefined} aria-hidden="true" />
      <div className="signal-film__edge" aria-hidden="true" />
      <div className="signal-film__signals" aria-hidden="true"><i /><i /><i /></div>
      <div className="signal-film__coordinates" aria-hidden="true"><span /><span /><span /></div>
      {!reduced && (
        <button type="button" className="film-control" aria-label={paused ? 'Play background film' : 'Pause background film'} onClick={() => setPaused((value) => !value)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
