import { Link, useSearchParams } from 'react-router-dom';
import logo from '../assets/tech-ascend-logo.svg';

type LogoTreatment = 'navy' | 'black' | 'white' | 'cobalt';

function useLogoPreview(): LogoTreatment | undefined {
  const [params] = useSearchParams();
  const treatment = import.meta.env.DEV ? params.get('logo') : undefined;
  if (treatment === 'navy' || treatment === 'black' || treatment === 'white' || treatment === 'cobalt') return treatment;
}

export default function CorporateLogo({ surface = 'light', onClick, previewOnly = false }: { surface?: 'light' | 'dark'; onClick?: () => void; previewOnly?: boolean }) {
  const preview = useLogoPreview();
  if (previewOnly && !preview) return null;
  if (!preview) {
    return (
      <Link to="/" data-surface={surface} className="corporate-logo corporate-logo--artwork"
        aria-label="Tech Ascend Consulting — home" onClick={onClick}>
        <img className="corporate-logo__asset" src={logo} alt="" width={261} height={201} />
      </Link>
    );
  }

  return (
    <Link to={`/?logo=${preview}`} data-logo={preview} data-surface={surface}
      className="corporate-logo" aria-label="Tech Ascend Consulting — home" onClick={onClick}>
      <span className="corporate-logo__mark" aria-hidden="true">TA</span>
      <span className="corporate-logo__type" aria-hidden="true">
        <strong>Tech Ascend</strong>
        <small>Consulting</small>
      </span>
    </Link>
  );
}
