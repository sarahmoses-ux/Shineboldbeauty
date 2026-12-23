import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import NewsletterSignup from './NewsletterSignup.jsx';

export default function Footer() {
  return <footer className="footer"><div className="footer-top"><div><Link className="wordmark footer-mark" to="/">shine<span>bold</span><i>beauty</i></Link><p>Confidence, in your own way.</p></div><div className="footer-links"><Link to="/shop">Shop all <ArrowUpRight size={15}/></Link><Link to="/lashes">ShineBold Lashes <ArrowUpRight size={15}/></Link><Link to="/wigs">ShineBold Wigs <ArrowUpRight size={15}/></Link><Link to="/about">Our story <ArrowUpRight size={15}/></Link><Link to="/contact">Customer care <ArrowUpRight size={15}/></Link><span className="footer-social-note">Instagram · TikTok</span></div><div className="footer-note"><p>We’re here for your questions, your ideas, and your next look.</p><span>CLIENT FIRST, BEAUTY ALWAYS.</span><NewsletterSignup/></div></div><div className="footer-bottom"><span>© SHINEBOLDBEAUTY 2026</span><span>QUALITY · CONFIDENCE · SELF-EXPRESSION</span><Link to="/">BACK TO HOME ↑</Link></div></footer>;
}
