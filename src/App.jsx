import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Button from './components/ui/Button.jsx';
import HomePage from './pages/HomePage.jsx';
import CollectionPage from './pages/CollectionPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AccountPage from './pages/AccountPage.jsx';
import ShopPage from './pages/ShopPage.jsx';

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const title = ({ '/': 'Home', '/shop': 'Shop', '/lashes': 'Lashes', '/wigs': 'Wigs', '/about': 'Our Story', '/contact': 'Contact', '/account': 'Account' })[pathname] || 'Page not found';
    document.title = `${title} | ShineBoldBeauty`;
  }, [pathname]);
  return null;
}

function ScrollReveals() {
  const { pathname } = useLocation();
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('is-revealed'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    elements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 90}ms`);
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return <section className="not-found"><p className="eyebrow"><span/> PAGE NOT FOUND</p><h1>Let’s get you<br/><em>back to beauty.</em></h1><Button href="/">Back to home</Button></section>;
}

export default function App() {
  return <><RouteEffects/><ScrollReveals/><Header/><main className="site-main"><Routes>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/shop" element={<ShopPage/>}/>
    <Route path="/lashes" element={<CollectionPage type="lashes"/>}/>
    <Route path="/wigs" element={<CollectionPage type="wigs"/>}/>
    <Route path="/about" element={<AboutPage/>}/>
    <Route path="/contact" element={<ContactPage/>}/>
    <Route path="/account" element={<AccountPage/>}/>
    <Route path="*" element={<NotFoundPage/>}/>
  </Routes></main><Footer/></>;
}
