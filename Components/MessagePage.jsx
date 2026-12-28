import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Seo from './Seo';
import { useLanguage } from './language-state';

function MessagePage({ title, text, to, action }) {
  const { pathname } = useLocation();
  return (
    <section className="page-head message">
      <Seo title={`${title} | Kodelume`} description={text} path={pathname} robots="noindex,follow" />
      <div className="wrap"><h1>{title}</h1><p>{text}</p><Link to={to} className="btn">{action}</Link></div>
    </section>
  );
}

export function NotFoundPage() {
  const { translate: tr } = useLanguage();
  return <MessagePage title={tr('Cette page n’existe pas.', 'This page does not exist.', 'Esta página no existe.')} text={tr('Le lien est peut-être ancien ou mal recopié.', 'The link may be old or mistyped.', 'Puede que el enlace sea antiguo o esté mal copiado.')} to="/" action={tr('Retour à l’accueil', 'Back to home', 'Volver al inicio')} />;
}

export function ThankYouPage() {
  const { translate: tr } = useLanguage();
  return <MessagePage title={tr('Merci, c’est bien reçu.', 'Thank you, we got it.', 'Gracias, recibido.')} text={tr('Nous vous répondons par e-mail pour confirmer le créneau.', 'We will email you to confirm the time slot.', 'Te escribiremos por correo para confirmar la cita.')} to="/" action={tr('Retour à l’accueil', 'Back to home', 'Volver al inicio')} />;
}
