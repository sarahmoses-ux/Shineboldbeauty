import { Link } from 'react-router-dom';
import { ArrowUpRight, UserRound } from 'lucide-react';

export default function AccountPage() {
  return <section className="account-page" data-reveal>
    <div className="account-mark"><UserRound size={25}/></div>
    <p className="eyebrow"><span/> YOUR SHINEBOLDBEAUTY ACCOUNT</p>
    <h1>Your beauty<br/><em>edit, all yours.</em></h1>
    <p>Save your favourite looks and keep your beauty details close. Secure customer sign-in is not connected to this site yet.</p>
    <Link className="button" to="/contact">Get personal recommendations <ArrowUpRight size={17}/></Link>
    <div className="account-details"><p className="eyebrow"><span/> YOUR PERSONAL BEAUTY SPACE</p><h2>What your account<br/>will help you <em>keep close.</em></h2><div><article><strong>Favourite looks</strong><p>Keep the styles you love together so you can return to your inspiration whenever you need it.</p></article><article><strong>Your preferences</strong><p>Save details that make it easier to explore a look that feels like you.</p></article><article><strong>Order updates</strong><p>When shopping and account services are connected, this space can keep your order information in one place.</p></article></div></div>
  </section>;
}
