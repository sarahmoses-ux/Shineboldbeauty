import EditorialPageHero from '../components/sections/EditorialPageHero.jsx';
import ProductGrid from '../components/sections/ProductGrid.jsx';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ShopPage() {
  return <>
    <EditorialPageHero eyebrow="THE SHINEBOLDBEAUTY EDIT" title="Find your" accent="signature." description="A considered edit of lashes and luxurious wigs. Explore the collections and find the look that feels true to you." imageSrc="/assets/images/beauty-portrait-editorial.jpg" imageAlt="Editorial beauty portrait with natural curls and a confident gaze"/>
    <ProductGrid id="page-content"/>
    <section className="shop-guide" data-reveal><div><p className="eyebrow"><span/> A THOUGHTFUL PLACE TO BEGIN</p><h2>Choose your<br/><em>kind of bold.</em></h2><p>Shopping for beauty is personal. Start with what you are curious about, then explore the category for visual inspiration and more detail.</p></div><div className="shop-guide-links"><Link to="/lashes"><span>01 / THE LASH EDIT</span><strong>Explore lashes</strong><ArrowUpRight size={22}/><small>See lash details, application imagery, and expressive eye looks.</small></Link><Link to="/wigs"><span>02 / THE WIG EDIT</span><strong>Explore wigs</strong><ArrowUpRight size={22}/><small>Browse examples of different lengths, textures, and styling ideas.</small></Link></div></section>
  </>;
}
