import EditorialPageHero from '../components/sections/EditorialPageHero.jsx';
import Button from '../components/ui/Button.jsx';

export default function AboutPage() {
  return <>
    <EditorialPageHero
      eyebrow="OUR STORY"
      title="Beauty is how"
      accent="you feel."
      description="ShineBoldBeauty grew from a lifelong love of beauty, fashion, and hairstyling—and a belief that every woman deserves to feel seen, valued, and confident."
      imageSrc="/assets/images/pink-beauty-editorial.jpg"
      imageAlt="Beauty portrait with dramatic lashes and warm blush styling"
      action={<Button href="/contact">Find your look</Button>}
    />
    <section className="about-panels" id="page-content" data-reveal>
      <article><p className="eyebrow"><span/> OUR MISSION</p><h2>Women first.<br/><em>Always.</em></h2><p>To put women first with quality beauty products and exceptional experiences that inspire confidence, celebrate individuality, and make every woman feel beautiful.</p></article>
      <article><p className="eyebrow"><span/> OUR VISION</p><h2>A more confident<br/><em>world.</em></h2><p>To grow into a globally recognised beauty brand that empowers women through confidence, quality, and self-expression.</p></article>
    </section>
    <section className="about-principles" data-reveal><p className="eyebrow"><span/> WHAT WE BELIEVE</p><h2>Beauty should make<br/>space for <em>you.</em></h2><div className="about-principle-grid"><article><span>01</span><h3>Confidence is personal</h3><p>Feeling good in your beauty look means something different to everyone. We celebrate the freedom to choose what feels right for you, from a subtle detail to a more expressive transformation.</p></article><article><span>02</span><h3>Self-expression has no rules</h3><p>Beauty can be playful, polished, soft, dramatic, or different every day. Lashes and hair are part of that language: small choices that can help you show up as yourself.</p></article><article><span>03</span><h3>Care begins with listening</h3><p>Client First, Beauty Always is the promise at the heart of ShineBoldBeauty. We want the experience to feel welcoming, thoughtful, and centred on the person behind the look.</p></article></div></section>
    <section className="about-quote"><span>“</span><blockquote>Client First,<br/>Beauty Always.</blockquote><p>THE SHINEBOLDBEAUTY PROMISE</p></section>
  </>;
}
