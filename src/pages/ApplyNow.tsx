import EnquiryPage from '../components/EnquiryPage';

export default function ApplyNow() {
  return (
    <EnquiryPage
      title="Register your interest"
      description="Get in touch about professional development and BA WorkXP, whether you’re exploring business analysis for the first time or building on training and workplace experience."
      providerUrl={import.meta.env.VITE_PROFESSIONAL_ENQUIRY_URL}
      returnTo="/#ba-workxp"
      returnLabel="Explore BA WorkXP"
    />
  );
}
