import { ArrowDown } from 'lucide-react';
import EditorialVisual from './EditorialVisual.jsx';

export default function EditorialPageHero({ eyebrow, title, accent, description, action, imageSrc, imageAlt }) {
  return <section className="editorial-hero editorial-hero-enter">
    <div className="editorial-hero-copy">
      <p className="eyebrow"><span/> {eyebrow}</p>
      <h1>{title}<br/><em>{accent}</em></h1>
      <p className="editorial-description">{description}</p>
      {action}
      <a className="editorial-scroll" href="#page-content"><ArrowDown size={15}/> DISCOVER MORE</a>
    </div>
    <EditorialVisual className="editorial-hero-image" label={eyebrow} title={`${title} ${accent}`} detail="SHINEBOLDBEAUTY" mark="S/B" imageSrc={imageSrc} imageAlt={imageAlt}/>
  </section>;
}
