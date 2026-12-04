import { Navigate, useParams } from 'react-router-dom';
import { EditorialAction, EditorialBody, EditorialHero, EditorialLinks } from '../components/Editorial';
import { editorial } from '../content/editorial';
import { servicePath, services, serviceTopics } from '../content/services';
import workshop from '../assets/workplace/process-workshop.webp';

const consulting = { label: 'Business & Technology Consulting', to: '/services' };
const serviceLinks = services.map(({ slug, name }) => ({ label: name, to: servicePath(slug) }));

export function Consulting() {
  const content = editorial.consulting;

  return (
    <main className="pt-20">
      <EditorialHero title={consulting.label} image={workshop}>
        {content?.introduction && <p className="mt-4 max-w-2xl text-lg">{content.introduction}</p>}
        <EditorialAction to="/contact">Make a business enquiry</EditorialAction>
      </EditorialHero>
      <EditorialLinks heading="Consulting services" links={serviceLinks} />
      <EditorialBody content={content} />
      <EditorialLinks heading="Explore by industry" links={[{ label: 'Industries', to: '/industries' }]} />
    </main>
  );
}

export function ConsultingService() {
  const { serviceSlug } = useParams();
  const service = services.find(({ slug }) => slug === serviceSlug);
  if (!service) return <Navigate to="/services" replace />;

  const { name, slug, image, layout, content, related } = service;
  const sections = (Object.keys(serviceTopics) as (keyof typeof serviceTopics)[]).flatMap((topic) => {
    const section = content?.topics?.[topic];
    return section ? [{ heading: serviceTopics[topic], ...section }] : [];
  });
  const relatedLinks = services.filter((item) => related.includes(item.slug)).map((item) => ({
    label: item.name,
    to: servicePath(item.slug),
  }));

  return (
    <main className="pt-20">
      <EditorialHero title={name} parent={consulting} layout={layout} image={image}>
        {content?.introduction && <p className="mt-4 max-w-2xl text-lg">{content.introduction}</p>}
        <EditorialAction to={`/contact?service=${slug}`}>Make a business enquiry</EditorialAction>
      </EditorialHero>
      {layout === 'editorial' && (
        <figure className="mx-auto max-w-7xl px-6 pt-10">
          <img src={image} alt="" width={1200} height={675} className="aspect-[2/1] w-full rounded-2xl object-cover" />
        </figure>
      )}
      <EditorialBody content={{ sections, faqs: content?.faqs }} />
      <EditorialLinks heading="Related consulting services" links={relatedLinks} />
      <EditorialLinks heading="Industries" links={[{ label: 'Explore industries', to: '/industries' }]} />
    </main>
  );
}
