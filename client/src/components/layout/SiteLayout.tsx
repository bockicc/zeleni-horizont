import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { SkipLink } from './SkipLink';
import { MobileActionBar } from './MobileActionBar';
import { BackToTopButton } from './BackToTopButton';
import { CartDrawer } from '../cart/CartDrawer';
import { captureUtm } from '../../features/checkout/utm';

export function SiteLayout() {
  const [cartOpen, setCartOpen] = useState(false);
  const location = useLocation();
  const showMobileActionBar = location.pathname !== '/porudzbina';
  useEffect(() => { captureUtm(); }, []);
  return (
    <div className={`min-h-screen bg-bg-primary text-text-primary md:pb-0 ${showMobileActionBar ? 'pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))]' : ''}`}>
      <SkipLink />
      <Header onCartOpen={() => setCartOpen(true)} />
      <main id="main-content">{<Outlet />}</main>
      <Footer />
      {showMobileActionBar && <MobileActionBar />}
      <BackToTopButton />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
