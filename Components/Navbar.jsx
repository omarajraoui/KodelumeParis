import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import KodelumeLogo from './KodelumeLogo';
import { LanguageSwitcher } from './LanguageContext';
import { useLanguage } from './language-state';

function Navbar() {
  const { translate: tr } = useLanguage();
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname, hash]);

  const links = [
    ['/expertise', tr('Services', 'Services', 'Servicios')],
    ['/#methode', tr('Méthode', 'Method', 'Método')],
    ['/missions-freelance', tr('Missions freelance', 'Freelance', 'Freelance')],
  ];

  return (
    <header className={`site-header ${pathname === '/' ? 'is-home' : ''} ${open ? 'is-open' : ''}`}>
      <Link to="/" className="brand" aria-label={tr('Kodelume, accueil', 'Kodelume, home', 'Kodelume, inicio')}>
        <KodelumeLogo variant="lamp" decorative className="brand-lamp" /><span>Kodelume</span>
      </Link>
      <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((value) => !value)}>{open ? tr('Fermer', 'Close', 'Cerrar') : 'Menu'}</button>
      <nav id="site-nav" aria-label={tr('Navigation principale', 'Main navigation', 'Navegación principal')}>
        {links.map(([to, label]) => <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined}>{label}</Link>)}
        <Link to="/reserver-un-appel" aria-current={pathname === '/reserver-un-appel' ? 'page' : undefined}>{tr('Réserver un appel', 'Book a call', 'Reservar una llamada')}</Link>
        <LanguageSwitcher />
      </nav>
    </header>
  );
}

export default Navbar;
