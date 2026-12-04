import { HomeAction, SectionHeading } from './HomepageEditorial';

export default function FinalCtaStrip() {
  return (
    <section aria-labelledby="home-enquiry" className="bg-[#111C33] text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
        <SectionHeading id="home-enquiry">Talk to Tech Ascend</SectionHeading>
        <div className="flex flex-wrap gap-3">
          <HomeAction to="/contact">Discuss your business requirements</HomeAction>
          <HomeAction to="/professional-development" tone="inverse">Explore professional development opportunities</HomeAction>
        </div>
      </div>
    </section>
  );
}
