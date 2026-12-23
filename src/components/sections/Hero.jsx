import Button from '../ui/Button.jsx';
import EditorialVisual from './EditorialVisual.jsx';

export default function Hero() {
  return <section className="hero hero-enter" id="top">
    <div className="hero-copy hero-copy-enter">
      <p className="eyebrow hero-eyebrow"><span/> CLIENT FIRST, BEAUTY ALWAYS.</p>
      <h1>Beauty that<br/>makes a <em>statement.</em></h1>
      <p className="hero-description">Discover beauty that celebrates your individuality. Explore lashes and luxurious wigs selected to help you shine boldly.</p>
      <div className="hero-actions"><Button href="/lashes">Shop the collection</Button><Button href="/about" light>Discover our story</Button></div>
    </div>
    <EditorialVisual className="hero-art hero-art-enter" label="THE SHINEBOLDBEAUTY EDIT" title="BOLD" detail="BEAUTY · YOUR WAY" mark="S/B" imageSrc="/assets/images/beauty-portrait-editorial.jpg" imageAlt="Beauty editorial portrait featuring expressive eyes, defined lashes, and natural curls" />
    <div className="hero-side-note">QUALITY · CONFIDENCE · SELF-EXPRESSION</div>
  </section>;
}
