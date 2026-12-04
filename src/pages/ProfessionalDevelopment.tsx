import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProfessionalDevelopmentExperience from '../components/ProfessionalDevelopmentExperience';

export default function ProfessionalDevelopment() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#pd-experience') document.getElementById('pd-experience')?.scrollIntoView();
  }, [hash]);

  return <ProfessionalDevelopmentExperience />;
}
