import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LanguageSwitcher } from './LanguageContext';
import { useLanguage } from './language-state';
import { CONTACT_EMAIL } from './site';

function Footer() {
  const { translate: tr } = useLanguage();
  const { pathname } = useLocation();
  const booking = pathname === '/reserver-un-appel' || pathname === '/merci';
  const missions = pathname === '/missions-freelance';
  return (
    <footer className="site-footer">
      <div className="wrap">
        {!booking && (
          <div className="footer-cta">
            <h2>{missions ? tr('Une mission à nous proposer ?', 'Have an assignment for us?', '¿Tienes una misión para nosotros?') : tr('Racontez-nous ce qui vous ralentit.', 'Tell us what slows you down.', 'Cuéntanos qué te frena.')}</h2>
            <div>
              <p>{tr('30 minutes en visio, gratuites. Vous repartez avec une idée claire de la suite.', '30 minutes by video, free. You leave with a clear idea of what comes next.', '30 minutos por videollamada, gratis. Te vas con una idea clara de los siguientes pasos.')}</p>
              <Link to={missions ? '/reserver-un-appel?type=mission' : '/reserver-un-appel'} className="btn btn-yellow">{tr('Réserver un appel', 'Book a call', 'Reservar una llamada')}</Link>
            </div>
          </div>
        )}
        <div className="footer-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <Link to="/expertise">{tr('Services', 'Services', 'Servicios')}</Link>
          <Link to="/missions-freelance">{tr('Missions freelance', 'Freelance', 'Freelance')}</Link>
          <Link to="/mentions-legales">{tr('Mentions légales', 'Legal notice', 'Aviso legal')}</Link>
          <Link to="/politique-confidentialite">{tr('Confidentialité', 'Privacy', 'Privacidad')}</Link>
          <LanguageSwitcher />
        </div>
      </div>
      <p className="footer-word" aria-hidden="true">Kodelume</p>
    </footer>
  );
}

export default Footer;
