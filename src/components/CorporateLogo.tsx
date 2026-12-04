import { Link, useSearchParams } from 'react-router-dom';

type LogoTreatment = 'navy' | 'black' | 'white' | 'cobalt';

function useLogoPreview(): LogoTreatment | undefined {
  const [params] = useSearchParams();
  const treatment = params.get('logo');
  if (treatment === 'navy' || treatment === 'black' || treatment === 'white' || treatment === 'cobalt') return treatment;
}

export default function CorporateLogo({ surface = 'light', onClick, previewOnly = false }: { surface?: 'light' | 'dark'; onClick?: () => void; previewOnly?: boolean }) {
  const preview = useLogoPreview();
  if (previewOnly && !preview) return null;
  const treatment = preview ?? (surface === 'dark' ? 'white' : 'cobalt');

  return (
    <Link to={preview ? `/?logo=${preview}` : '/'} data-logo={treatment} data-surface={surface}
      className="corporate-logo" aria-label="Tech Ascend Consultancy Limited — home" onClick={onClick}>
      <span className="corporate-logo__mark" aria-hidden="true">TA</span>
      <span className="corporate-logo__type" aria-hidden="true">
        <strong>Tech Ascend</strong>
        <small>Consultancy Limited</small>
      </span>
    </Link>
  );
}
