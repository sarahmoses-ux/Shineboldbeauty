import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

export default function NewsletterSignup() {
  const [notice, setNotice] = useState('');
  return <form className="footer-newsletter" onSubmit={event => { event.preventDefault(); setNotice('Newsletter sign-up is not connected yet.'); }}>
    <label htmlFor="newsletter-email">Notes from the beauty desk</label>
    <div><input id="newsletter-email" type="email" required placeholder="Your email address"/><button type="submit" aria-label="Join the newsletter"><ArrowUpRight size={17}/></button></div>
    <small aria-live="polite">{notice || 'New collections, beauty notes, and a little inspiration.'}</small>
  </form>;
}
