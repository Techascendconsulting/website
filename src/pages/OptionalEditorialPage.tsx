import { Navigate, useLocation } from 'react-router-dom';
import { EditorialBody, EditorialHero } from '../components/Editorial';
import { hasEditorialContent } from '../content/editorial';
import type { EditorialContent } from '../content/editorial';

export default function OptionalEditorialPage({ title, content, fallback }: {
  title: string;
  content?: EditorialContent;
  fallback: string;
}) {
  const { search } = useLocation();
  if (!hasEditorialContent(content)) return <Navigate to={{ pathname: fallback, search }} replace />;

  return (
    <main className="pt-20">
      <EditorialHero title={title} layout="editorial" parent={{ label: 'Our Company', to: '/about' }}>
        {content?.introduction && <p className="mt-4 max-w-2xl text-lg">{content.introduction}</p>}
      </EditorialHero>
      <EditorialBody content={content} />
    </main>
  );
}
