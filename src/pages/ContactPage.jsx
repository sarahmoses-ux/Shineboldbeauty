import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import EditorialPageHero from '../components/sections/EditorialPageHero.jsx';
import { useState } from 'react';

export default function ContactPage() {
  const [notice, setNotice] = useState('');
  return <>
    <EditorialPageHero
      eyebrow="HERE FOR YOU"
      title="Let's find your"
      accent="beautiful."
      description="Not sure where to start? Explore the collections at your own pace. ShineBoldBeauty is built around personal recommendations and care that puts you first."
      imageSrc="/assets/images/beauty-campaign.jpg"
      imageAlt="Close-up beauty portrait with defined lashes and warm chocolate tones"
      action={<Link className="button" to="/about">Get to know us <ArrowUpRight size={17}/></Link>}
    />
    <section className="contact-options" id="page-content" data-reveal>
      <p className="eyebrow"><span/> START WITH WHAT YOU LOVE</p>
      <h2>How can we help<br/><em>you feel amazing?</em></h2>
      <div className="contact-option-grid">
        <Link to="/lashes"><span>01 / LASHES</span><strong>Find your lash look</strong><ArrowUpRight size={22}/></Link>
        <Link to="/wigs"><span>02 / WIGS</span><strong>Explore the wig collection</strong><ArrowUpRight size={22}/></Link>
      </div>
    </section>
    <section className="contact-help" data-reveal><p className="eyebrow"><span/> A LITTLE GUIDANCE</p><h2>Start with the<br/><em>look you imagine.</em></h2><div className="contact-help-columns"><p>If you are exploring lashes, think about the kind of finish you enjoy and how you want your eyes to feel in the overall look. The lash page gathers product and application inspiration to help you consider the details.</p><p>If you are considering a wig, start with the textures, lengths, and styling moods that catch your eye. The wig page brings together visual examples to help you find a direction for your personal style.</p><p>For questions beyond the inspiration galleries, the contact form is ready to capture your message, but customer-care delivery has not been connected yet. Your message will not be sent until that connection is set up.</p></div></section>
    <section className="contact-form-section" data-reveal>
      <div><p className="eyebrow"><span/> PERSONAL CUSTOMER CARE</p><h2>Tell us what<br/><em>you have in mind.</em></h2><p>Have a question or want a little help finding your look? Share a few details and we’ll be ready to help once the customer-care channel is connected.</p></div>
      <form className="contact-form" onSubmit={event => { event.preventDefault(); setNotice('This form is not connected yet. Your message was not sent.'); }}>
        <label>Your name<input autoComplete="name" required name="name"/></label>
        <label>Email address<input autoComplete="email" required name="email" type="email"/></label>
        <label>What can we help with?<select name="topic" defaultValue=""><option value="" disabled>Select a topic</option><option>Lashes</option><option>Wigs</option><option>Product recommendation</option><option>Something else</option></select></label>
        <label>Your message<textarea name="message" rows="4" required/></label>
        <button className="button" type="submit">Send your message <ArrowUpRight size={17}/></button>
        <p className="form-notice" role="status">{notice}</p>
      </form>
    </section>
  </>;
}
