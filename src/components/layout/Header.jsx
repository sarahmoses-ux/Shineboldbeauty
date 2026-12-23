import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import SearchDialog from './SearchDialog.jsx';
import CartDrawer from './CartDrawer.jsx';

const links = [ ['Shop', '/shop'], ['Lashes', '/lashes'], ['Wigs', '/wigs'], ['About', '/about'], ['Contact', '/contact'] ];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  return <>
    <div className="announcement">Client First, Beauty Always <span>✳</span> Beauty that celebrates you</div>
    <header className="site-header">
      <button className="icon-button mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <Link className="wordmark" to="/" aria-label="ShineBoldBeauty home">shine<span>bold</span><i>beauty</i></Link>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => <NavLink key={label} to={href} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <button className="header-action" onClick={() => setSearchOpen(true)} aria-label="Search"><Search size={18}/><span>Search</span></button>
        <Link className="header-action account-action" to="/account" aria-label="Account"><UserRound size={18}/><span>Account</span></Link>
        <button className="header-action bag-action" onClick={() => setCartOpen(true)} aria-label="Open shopping bag"><ShoppingBag size={18}/><span>Bag</span><b>0</b></button>
      </div>
    </header>
    <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)}/>
    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)}/>
  </>;
}
