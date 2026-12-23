import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const searchItems = [
  { label: 'Shop all collections', category: 'Shop', to: '/shop', terms: 'shop collection beauty' },
  { label: 'ShineBold Lashes', category: 'Collection', to: '/lashes', terms: 'lash lashes eye' },
  { label: 'ShineBold Wigs', category: 'Collection', to: '/wigs', terms: 'wig wigs hair' },
  { label: 'Our story', category: 'ShineBoldBeauty', to: '/about', terms: 'about mission vision brand' },
  { label: 'Contact & personal recommendations', category: 'Customer care', to: '/contact', terms: 'contact help recommendation' },
  { label: 'My account', category: 'Account', to: '/account', terms: 'account sign in profile' },
];

export default function SearchDialog({ open, onClose }) {
  const [query, setQuery] = useState('');
  const input = useRef(null);
  useEffect(() => {
    if (open) input.current?.focus();
    else setQuery('');
  }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const handleKey = event => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);
  if (!open) return null;
  const matches = searchItems.filter(item => `${item.label} ${item.terms}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="dialog-scrim" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-heading">
      <div className="dialog-head"><p className="eyebrow"><span/> SHINEBOLDBEAUTY SEARCH</p><button className="plain-icon" onClick={onClose} aria-label="Close search"><X/></button></div>
      <h2 id="search-heading">What are you <em>looking for?</em></h2>
      <label className="search-field"><Search size={19}/><input ref={input} value={query} onChange={event => setQuery(event.target.value)} placeholder="Search lashes, wigs, our story…"/><span>ESC</span></label>
      <div className="search-results" aria-live="polite">{matches.length ? matches.map(item => <Link key={item.to} to={item.to} onClick={onClose}><span><small>{item.category}</small>{item.label}</span><ArrowUpRight size={18}/></Link>) : <p>No matches yet. Try “lashes” or “wigs”.</p>}</div>
    </section>
  </div>;
}
