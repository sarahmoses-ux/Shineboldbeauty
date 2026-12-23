import { ArrowUpRight, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export default function CartDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = event => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);
  if (!open) return null;
  return <div className="drawer-scrim" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-heading">
      <div className="drawer-head"><div><p className="eyebrow"><span/> YOUR EDIT</p><h2 id="cart-heading">Shopping bag <span>(0)</span></h2></div><button className="plain-icon" onClick={onClose} aria-label="Close shopping bag"><X/></button></div>
      <div className="empty-bag"><span className="empty-bag-icon"><ShoppingBag size={23}/></span><p className="eyebrow">YOUR BAG IS WAITING</p><h3>Find something<br/><em>beautiful.</em></h3><p>Browse lashes and wigs, then return here to review your selections.</p><Link className="button" to="/lashes" onClick={onClose}>Explore lashes <ArrowUpRight size={17}/></Link><Link className="drawer-secondary" to="/wigs" onClick={onClose}>Or discover the wig collection</Link></div>
      <p className="drawer-note">Cart and checkout will be available when the product catalogue and store connection are added.</p>
    </aside>
  </div>;
}
