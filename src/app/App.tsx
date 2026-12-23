import { useEffect, useState } from 'react';
import LandingPage from '../features/landing/LandingPage';
import AccountPortal from '../features/account/AccountPortal';
import { getSiteAppearance } from '../lib/storage';

type Route = 'landing' | 'admin' | 'client' | 'staff';

function getRoute(): Route {
  const hash = window.location.hash;
  if (hash === '#admin') return 'admin';
  if (hash === '#client' || hash === '#account') return 'client';
  if (hash === '#staff') return 'staff';
  return 'landing';
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute);

  useEffect(() => {
    const syncRoute = () => setRoute(getRoute());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    const applyAppearance = () => {
      const appearance = getSiteAppearance();
      const root = document.documentElement;
      root.style.setProperty('--orange', appearance.accent);
      root.style.setProperty('--orange-soft', appearance.accent);
      root.style.setProperty('--site-bg', appearance.background);
      root.style.setProperty('--site-surface', appearance.surface);
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', appearance.background);
    };
    applyAppearance();
    window.addEventListener('sunshine:appearance-updated', applyAppearance);
    window.addEventListener('storage', applyAppearance);
    return () => {
      window.removeEventListener('sunshine:appearance-updated', applyAppearance);
      window.removeEventListener('storage', applyAppearance);
    };
  }, []);

  useEffect(() => {
    if (route !== 'landing' || window.location.hash !== '#booking-form') return;
    const frame = window.requestAnimationFrame(() => {
      const form = document.getElementById('booking-form');
      form?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      form?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [route]);

  if (route === 'admin') return <AccountPortal initialRole="staff" />;
  if (route === 'client') return <AccountPortal initialRole="client" />;
  if (route === 'staff') return <AccountPortal initialRole="staff" />;
  return <LandingPage />;
}
