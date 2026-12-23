import Button from '../ui/Button.jsx';
import EditorialVisual from './EditorialVisual.jsx';

export default function BrandNote() {
  return <section className="brand-note" id="story" data-reveal>
    <EditorialVisual className="brand-photo" label="OUR PHILOSOPHY" title="BEAUTY" detail="CONFIDENCE · SELF-EXPRESSION" mark="S/B" imageSrc="/assets/images/pink-beauty-editorial.jpg" imageAlt="Beauty campaign portrait with defined lashes and a soft blush styling detail" />
    <div className="brand-note-copy"><p className="eyebrow"><span/> BEAUTY IS PERSONAL</p><h2>Seen. Valued.<br/><em>Beautiful.</em></h2><p>ShineBoldBeauty grew from a love of beauty, fashion, and hairstyling—and a belief that beauty is about how you feel. We put women first with quality products, thoughtful recommendations, and care that celebrates your individuality.</p><Button href="/about">Our story</Button></div>
    <span className="brand-scribble">feel<br/>like you.</span>
  </section>;
}
