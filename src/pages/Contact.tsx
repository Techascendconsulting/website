import { Link } from 'react-router-dom';
import EnquiryPage from '../components/EnquiryPage';

export default function Contact() {
  return (
    <>
      <EnquiryPage
        title="Business enquiries"
        description="Tell us about your organisation and what you’d like to achieve. We can discuss support with business analysis, process improvement, transformation and delivery."
        providerUrl={import.meta.env.VITE_BUSINESS_ENQUIRY_URL}
        returnTo="/#consulting-expertise"
        returnLabel="Explore consulting services"
      />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <p>Looking for professional development? <Link to="/apply" className="font-semibold text-purple-800 underline underline-offset-4">Register your interest</Link>.</p>
      </div>
    </>
  );
}
