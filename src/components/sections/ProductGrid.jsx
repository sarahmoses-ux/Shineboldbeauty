import { ArrowUpRight } from 'lucide-react';
import { products } from '../../data/products.js';
import { Link } from 'react-router-dom';
import EditorialVisual from './EditorialVisual.jsx';

export default function ProductGrid({ id = 'collections' }) {
  return <section className="shop section-wrap" id={id} data-reveal>
    <div className="section-heading"><div><p className="eyebrow"><span/> FIND YOUR SHINE</p><h2>Made for your<br/><em>kind of bold.</em></h2></div><p className="shop-intro">Explore the collections. We’ll help you find the look that feels like you.</p></div>
    <div className="product-grid">{products.map((product, index) => <article className="product-card" key={product.id} id={product.id}>
      <Link className={`product-image ${product.tone}`} to={`/${product.id}`}><EditorialVisual className={`collection-art collection-art-${product.id}`} label={product.label} title={product.artTitle} detail={product.artDetail} mark={product.artMark} imageSrc={product.image} imageAlt={product.imageAlt}/><span className="quick-add" aria-hidden="true"><ArrowUpRight size={20}/></span></Link>
      <div className="product-meta"><div><p>{product.category}</p><h3>{product.name}</h3></div><Link className="product-action" to={`/${product.id}`}>{product.action} ↗</Link></div>
    </article>)}</div>
  </section>;
}
