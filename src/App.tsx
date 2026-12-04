import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import { CreativeMotion } from './components/CreativeMotion';
import Footer from './components/Footer';
import RouteEffects from './components/RouteEffects';
import Home from './pages/Home';
import { lazy, Suspense, useState } from 'react';
import { readEnquiryAttribution } from './content/enquiries';
import { Consulting, ConsultingService } from './pages/Consulting';
import { About, BaWorkXp } from './pages/CompanyPages';
import { Industries, IndustryRedirect } from './pages/Industries';
import OptionalEditorialPage from './pages/OptionalEditorialPage';
import { editorial } from './content/editorial';

import { volunteerProgrammePath } from './content/volunteerProgramme';

const VolunteerProgramme = lazy(() => import('./pages/VolunteerProgramme'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const BusinessEnquiryPage = lazy(() => import('./components/BusinessEnquiryPage'));
const EnquiryPage = lazy(() => import('./components/EnquiryPage'));
const ProfessionalDevelopment = lazy(() => import('./pages/ProfessionalDevelopment'));

const redirects = [
  ['/consulting', '/services'],
  ['/training-pathway', '/professional-development'],
  ['/talent-development', '/professional-development'],
  ['/work-experience', '/ba-workxp'],
  ['/resources', '/insights'],
  ['/success-stories', '/reviews'],
];

function Redirect({ to }: { to: string }) {
  const { search } = useLocation();
  return <Navigate to={{ pathname: to, search }} replace />;
}

export default function App() {
  const [attribution] = useState(() => readEnquiryAttribution(window.location));
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-white">
        <RouteEffects />
        <CreativeMotion />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Consulting />} />
          <Route path="/services/:serviceSlug" element={<ConsultingService />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/:industryId" element={<IndustryRedirect />} />
          <Route path="/professional-development" element={<Suspense fallback={<main className="min-h-screen" aria-busy="true" />}><ProfessionalDevelopment /></Suspense>} />
          <Route path="/ba-workxp" element={<BaWorkXp />} />
          <Route path={volunteerProgrammePath} element={<Suspense fallback={<main className="min-h-screen" aria-busy="true" />}><VolunteerProgramme /></Suspense>} />
          <Route path="/about" element={<About />} />
          <Route path="/case-studies" element={<OptionalEditorialPage title="Case studies" content={editorial.caseStudies} fallback="/about" />} />
          <Route path="/reviews" element={<OptionalEditorialPage title="Reviews" content={editorial.reviews} fallback="/about" />} />
          <Route path="/insights" element={<OptionalEditorialPage title="Insights" content={editorial.insights} fallback="/about" />} />
          {redirects.map(([from, to]) => <Route key={from} path={from} element={<Redirect to={to} />} />)}
          <Route path="/contact-us" element={<Suspense fallback={<main className="min-h-screen" aria-busy="true" />}><ContactUs /></Suspense>} />
          <Route path="/contact" element={<Suspense fallback={<main className="min-h-screen" aria-busy="true" />}><BusinessEnquiryPage attribution={attribution} /></Suspense>} />
          <Route path="/careers" element={
            <main className="mx-auto min-h-[65vh] max-w-7xl px-6 pb-20 pt-36">
              <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-6xl">Careers at Tech Ascend</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed">For enquiries about working at Tech Ascend Consulting, email our team with a short introduction and the kind of work you are interested in.</p>
              <a className="mt-5 inline-block font-semibold text-cobalt underline" href="mailto:admin@techascendconsulting.com?subject=Careers%20enquiry">Email a careers enquiry</a>
            </main>
          } />
          <Route path="/apply" element={<Suspense fallback={<main className="min-h-screen" aria-busy="true" />}><EnquiryPage attribution={attribution} /></Suspense>} />
          <Route path="*" element={
            <main className="min-h-[65vh] max-w-7xl mx-auto px-6 pt-36 pb-20">
              <h1 className="text-4xl font-bold text-slate-900">Page not found</h1>
              <Link to="/" className="mt-5 inline-block font-semibold text-cobalt underline">Return to the homepage</Link>
            </main>
          } />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
