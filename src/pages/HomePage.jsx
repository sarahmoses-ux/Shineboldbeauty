import Hero from '../components/sections/Hero.jsx';
import ProductGrid from '../components/sections/ProductGrid.jsx';
import BrandNote from '../components/sections/BrandNote.jsx';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function HomePage() {
  return <><Hero/><ProductGrid/><section className="home-guide" aria-labelledby="home-guide-title" data-reveal><div><p className="eyebrow"><span/> THE SHINEBOLDBEAUTY APPROACH</p><h2 id="home-guide-title">Your beauty,<br/><em>your own rules.</em></h2></div><div className="home-guide-copy"><p>Some days call for a soft finishing touch. Others call for a whole new look. ShineBoldBeauty celebrates both, with lashes and wigs as ways to play with your style and express more of who you are.</p><p>There is no single way to feel beautiful. Start with the detail you want to change, take inspiration from the collections, and choose a look that feels comfortable and unmistakably yours.</p><Link className="text-link" to="/about">MEET THE BRAND <ArrowUpRight size={16}/></Link></div></section><BrandNote/><section className="ticker" aria-label="Our promise"><div>CLIENT FIRST, BEAUTY ALWAYS <span>✳</span> FIND YOUR LOOK <span>✳</span> CELEBRATE YOURSELF <span>✳</span> CLIENT FIRST, BEAUTY ALWAYS <span>✳</span> FIND YOUR LOOK <span>✳</span></div></section></>;
}
