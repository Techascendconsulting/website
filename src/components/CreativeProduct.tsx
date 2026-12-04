import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import overview from '../assets/ba-workxp/overview.webp';
import walkthrough from '../assets/ba-workxp/how-it-works.webp';
import audience from '../assets/ba-workxp/who-its-for.webp';

const product = [
  { title: 'Overview', image: overview, height: 385, href: 'https://www.baworkxp.com/', action: 'Visit BA WorkXP' },
  { title: 'How it works', image: walkthrough, height: 435, href: 'https://www.baworkxp.com/how-it-works', action: 'Open How it works' },
  { title: 'Who it’s for', image: audience, height: 420, href: 'https://www.baworkxp.com/who-its-for', action: 'Open Who it’s for' },
];

export default function CreativeProduct() {
  const [active, setActive] = useState(0);
  const item = product[active];

  return (
    <div className="product-brand product-window">
      <div className="product-window__bar"><span aria-hidden="true">● ● ●</span><span>BA WorkXP public preview</span></div>
      <div className="product-window__viewport" aria-live="polite">
        <img key={item.image} src={item.image} alt={`BA WorkXP public ${item.title.toLowerCase()} page`}
          width={1280} height={item.height} loading="lazy" />
      </div>
      <div className="product-window__controls" aria-label="BA WorkXP public previews">
        {product.map(({ title }, index) => (
          <button key={title} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{title}</button>
        ))}
        <a href={item.href}>{item.action}<ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
  );
}
