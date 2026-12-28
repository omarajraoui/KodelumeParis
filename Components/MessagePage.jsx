import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Seo from './Seo';
import { useLanguage } from './language-state';

function MessagePage({ eyebrow, title, text, to, action }) {
  const { pathname } = useLocation();
  return (
    <section className="page-enter grid min-h-[70vh] place-items-center bg-[#faf9f5] px-5 py-24 text-center text-[#081a33]">
      <Seo title={`${title} — KODELUME`} description={text} path={pathname} robots="noindex,follow" />
      <div className="max-w-2xl">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[.18em] text-[#8a6818]">{eyebrow}</p>
        <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1] tracking-[-.05em] sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-[#274363]/[.85]">{text}</p>
        <Link to={to} className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#081a33] px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#f4be32] hover:text-[#081a33]">{action} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  const { translate: tr } = useLanguage();
  return <MessagePage eyebrow="404" title={tr('Cette page n’existe pas.', 'This page does not exist.', 'Esta página no existe.')} text={tr('Le lien est peut-être ancien ou mal recopié.', 'The link may be old or mistyped.', 'Puede que el enlace sea antiguo o esté mal copiado.')} to="/" action={tr('Retour à l’accueil', 'Back to home', 'Volver al inicio')} />;
}

export function ThankYouPage() {
  const { translate: tr } = useLanguage();
  return <MessagePage eyebrow={tr('Demande envoyée', 'Request sent', 'Solicitud enviada')} title={tr('Merci, c’est bien reçu.', 'Thank you, we got it.', 'Gracias, recibido.')} text={tr('Nous vous répondons par e-mail pour confirmer le créneau.', 'We will email you to confirm the time slot.', 'Te escribiremos por correo para confirmar la cita.')} to="/references" action={tr('Voir nos réalisations', 'See our work', 'Ver nuestros proyectos')} />;
}
