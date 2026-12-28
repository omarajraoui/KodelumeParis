import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import KodelumeLogo from './KodelumeLogo';
import { LanguageSwitcher } from './LanguageContext';
import { useLanguage } from './language-state';

function Brand() {
  return (
    <KodelumeLogo className="h-11 w-14 sm:h-12 sm:w-16" />
  );
}

function Navbar() {
  const { translate: tr } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => { setMobileOpen(false); }, [pathname, hash]);

  const links = [
    { to: '/expertise', label: tr('Expertises', 'Expertise', 'Servicios'), active: pathname === '/expertise' },
    { to: '/references', label: tr('Réalisations', 'Work', 'Proyectos'), active: pathname === '/references' || pathname.startsWith('/projects') },
    { to: '/#methode', label: tr('Méthode', 'Method', 'Método'), active: pathname === '/' && hash === '#methode' },
  ];

  return (
    <header className={`${pathname === '/' ? 'fixed' : 'sticky'} left-0 right-0 top-0 z-50 px-3 py-3 text-[#081a33]`}>
      <nav className="navigation-glass relative mx-auto flex h-[72px] max-w-[1040px] items-center justify-between rounded-[20px] px-4 sm:px-6" aria-label={tr('Navigation principale', 'Main navigation', 'Navegación principal')}>
        <Link to="/" aria-label={tr('Kodelume — Accueil', 'Kodelume — Home', 'Kodelume — Inicio')}>
          <Brand />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={link.active ? 'page' : undefined}
              className={`rounded-lg px-4 py-2.5 text-[13px] font-bold transition ${link.active ? 'bg-[#eceae3] text-[#081a33]' : 'text-[#081a33]/[.85] hover:bg-[#f0eee8] hover:text-[#081a33]'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link to="/reserver-un-appel" className="inline-flex items-center rounded-lg bg-[#081a33] px-5 py-3 text-xs font-extrabold text-white shadow-[0_8px_18px_rgba(8,26,51,0.16)] transition hover:-translate-y-0.5 hover:bg-[#f4be32] hover:text-[#081a33]">
            {tr('Réserver un appel', 'Book a call', 'Reservar una llamada')}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link to="/reserver-un-appel" className="rounded-lg bg-[#081a33] px-3.5 py-2.5 text-xs font-extrabold text-white">
            {tr('Appel', 'Call', 'Llamada')}
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[#081a33]/10 bg-[#f0eee8] text-[#081a33]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? tr('Fermer le menu', 'Close menu', 'Cerrar menú') : tr('Ouvrir le menu', 'Open menu', 'Abrir menú')}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span className="relative h-4 w-5">
              <span className={`absolute left-0 top-1 h-0.5 w-5 bg-current transition ${mobileOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`absolute bottom-1 left-0 h-0.5 w-5 bg-current transition ${mobileOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </nav>

      <div id="mobile-navigation" className={`mx-auto mt-2 max-w-[1040px] rounded-[20px] border border-white/70 bg-[#faf9f5]/95 shadow-[0_14px_36px_rgba(8,26,51,0.12)] backdrop-blur-2xl lg:hidden ${mobileOpen ? 'block' : 'hidden'}`}>
        <div className="px-6 py-4">
          {links.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className="flex items-center justify-between border-b border-[#081a33]/10 py-4 text-lg font-extrabold">
              {link.label}
              <svg aria-hidden="true" className="h-4 w-4 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" /></svg>
            </Link>
          ))}
          <div className="flex items-center justify-between py-4">
            <span className="text-[11px] font-bold uppercase tracking-[.15em] text-[#081a33]/[.85]">{tr('Langue', 'Language', 'Idioma')}</span>
            <LanguageSwitcher />
          </div>
          <Link to="/reserver-un-appel" onClick={() => setMobileOpen(false)} className="mb-2 block rounded-lg bg-[#081a33] px-5 py-3.5 text-center text-sm font-extrabold text-white">{tr('Réserver un appel de 30 min', 'Book a 30-min call', 'Reservar una llamada de 30 min')}</Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
