import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import EditorialPageHero from '../components/sections/EditorialPageHero.jsx';
import Button from '../components/ui/Button.jsx';

const collectionImages = {
  lashes: [
    { src: 'brand-lash-eye.jpg', alt: 'Close-up concept beauty image from the brand presentation showing long lashes', note: 'THE LASH LOOK' },
    { src: 'brand-lash-tray.jpg', alt: 'Branded lash presentation concept showing several lash cluster lengths in a case', note: 'LASH LENGTHS' },
    { src: 'brand-lash-style.jpg', alt: 'Lash cluster concept image from the brand presentation', note: 'LASH CLUSTERS' },
    { src: 'lashes-pink-pair.jpg', alt: 'Pair of false lashes arranged on a soft pink background', note: 'LASH SET' },
    { src: 'lashes-flatlay-tweezers.jpg', alt: 'False lashes beside precision tweezers', note: 'LASH DETAIL' },
    { src: 'lashes-pink-packaging.jpg', alt: 'Several false lash boxes arranged together', note: 'LASH PACKAGING' },
    { src: 'beauty-campaign.jpg', alt: 'Close-up beauty portrait with expressive eye makeup and lashes', note: 'THE FINISHED LOOK' },
    { src: 'lashes-application.jpg', alt: 'False lash application with tweezers', note: 'APPLICATION' },
  ],
  wigs: [
    { src: 'brand-wig-bundle.jpg', alt: 'Branded hair bundle concept presentation in a chocolate and blush box', note: 'BRAND CONCEPT' },
    { src: 'brand-wig-extensions.jpg', alt: 'Dark hair bundles shown with blush ribbons in the brand presentation', note: 'HAIR TEXTURE' },
    { src: 'brand-wig-detail.jpg', alt: 'Close-up of a dark hair bundle with branded wrap from the concept presentation', note: 'TEXTURE DETAIL' },
    { src: 'wig-brunette-mannequin.jpg', alt: 'Long brunette wig displayed on a mannequin', note: 'BRUNETTE LENGTH' },
    { src: 'wig-blonde-mannequin.jpg', alt: 'Blonde wig displayed on a mannequin', note: 'BLONDE STYLE' },
    { src: 'wig-collection-shop.jpg', alt: 'A woman browsing a display of wigs in several styles', note: 'STYLE OPTIONS' },
  ],
};

const collections = {
  lashes: {
    eyebrow: 'THE LASH COLLECTION', title: 'A little more', accent: 'you.',
    description: 'Explore statement-making lashes selected to complement your style and bring your beauty look to life.',
    image: '/assets/images/brand-lash-eye.jpg', imageAlt: 'Lash campaign concept image from the ShineBoldBeauty brand presentation',
    statement: 'Find your lash look.', category: 'Lashes, chosen around your style.',
  },
  wigs: {
    eyebrow: 'THE WIG COLLECTION', title: 'Make room for', accent: 'bold.',
    description: 'Discover luxurious wigs chosen to celebrate your individuality and help you feel confident in every look.',
    image: '/assets/images/brand-wig-bundle.jpg', imageAlt: 'ShineBoldBeauty wig and hair bundle packaging concept from the brand presentation',
    statement: 'Your hair. Your expression.', category: 'Explore luxurious wigs.',
  },
};

export default function CollectionPage({ type }) {
  const collection = collections[type];
  return <>
    <EditorialPageHero
      eyebrow={collection.eyebrow}
      title={collection.title}
      accent={collection.accent}
      description={collection.description}
      imageSrc={collection.image}
      imageAlt={collection.imageAlt}
      action={<Button href="/contact">Get personal recommendations</Button>}
    />
    <section className="collection-gallery" aria-labelledby="collection-gallery-title" data-reveal>
      <div className="collection-gallery-heading">
        <div><p className="eyebrow"><span/> {type === 'lashes' ? 'LASH DETAILS & LOOKS' : 'TEXTURE, LENGTH & STYLE'}</p><h2 id="collection-gallery-title">Explore the<br/><em>{type === 'lashes' ? 'lash details.' : 'many looks.'}</em></h2></div>
        <p>Visual inspiration from the brand presentation and category examples. Concept images are not confirmation of current product stock or final packaging.</p>
      </div>
      <div className={`collection-gallery-grid collection-gallery-${type}`}>
        {collectionImages[type].map((item, index) => <figure className="collection-gallery-item" key={item.src}>
          <img src={`/assets/images/${item.src}`} alt={item.alt} loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
          <figcaption><span>{item.note}</span><span>0{index + 1}</span></figcaption>
        </figure>)}
      </div>
    </section>
    <section className="collection-detail" aria-labelledby="collection-detail-title" data-reveal>
      <div><p className="eyebrow"><span/> {type === 'lashes' ? 'A CLOSER LOOK' : 'MAKE IT YOURS'}</p><h2 id="collection-detail-title">{type === 'lashes' ? <>Little details.<br/><em>Big expression.</em></> : <>A new shape.<br/><em>A new feeling.</em></>}</h2></div>
      {type === 'lashes' ? <div className="collection-detail-copy"><p>Lashes can shift the feeling of a beauty look in an instant. They can bring a little definition, add a more noticeable finish, or become the detail that makes the whole look feel complete.</p><p>Explore the imagery for ideas around lash shape, presentation, and application. Think about the kind of look you enjoy wearing and how you want it to sit alongside your own makeup style. The images here are inspiration, not a confirmed list of available ShineBoldBeauty lash styles.</p><Link className="text-link" to="/contact">ASK ABOUT YOUR LOOK <ArrowUpRight size={16}/></Link></div> : <div className="collection-detail-copy"><p>A wig can open up a new way to explore length, shape, texture, and colour. Whether you are drawn to soft movement, a full curl, a sleek finish, or a different silhouette, the right inspiration starts with what makes you feel like yourself.</p><p>Use these photos to explore different styling directions and textures. They are illustrative category images and do not confirm available ShineBoldBeauty wig styles, lengths, colours, or construction details.</p><Link className="text-link" to="/contact">TALK THROUGH YOUR IDEAS <ArrowUpRight size={16}/></Link></div>}
    </section>
    <section className="collection-story" id="page-content" data-reveal>
      <span className="oversized-number">0{type === 'lashes' ? '1' : '2'}</span>
      <div><p className="eyebrow"><span/> CLIENT FIRST, BEAUTY ALWAYS.</p><h2>{collection.statement}</h2></div>
      <div className="collection-story-side"><p>{collection.category} We’re here to make finding the right look feel welcoming, personal, and confidence-building. Take your time with the details, follow the looks that catch your eye, and let your own preferences lead the way.</p><Link className="text-link" to="/contact">LET US HELP YOU CHOOSE <ArrowUpRight size={16}/></Link></div>
    </section>
    <section className="collection-cta" data-reveal><p className="eyebrow"><span/> YOUR BEAUTY, YOUR WAY</p><h2>Feel beautiful.<br/><em>Feel like you.</em></h2><Button href={type === 'lashes' ? '/wigs' : '/lashes'} light>Explore {type === 'lashes' ? 'wigs' : 'lashes'}</Button></section>
  </>;
}
