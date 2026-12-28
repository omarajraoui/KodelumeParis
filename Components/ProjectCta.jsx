import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from './language-state';

const projects = [
  { slug: 'maison-benjelloun', name: 'Maison Benjelloun' },
  { slug: 'arriba-surf-camp', name: 'Arriba Surf Camp' },
  { slug: 'sol', name: 'Sol' },
  { slug: 'ora', name: 'ORA' },
];

// Shared closing section: every case study ends with the same call to action.
function ProjectCta({ slug, title, status }) {
  const { translate: tr } = useLanguage();
  const next = projects[(projects.findIndex((project) => project.slug === slug) + 1) % projects.length];
  return (
    <section className="project-cta bg-[#081a33] px-5 py-24 text-center text-white sm:px-10 sm:py-32 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[.18em] text-[#f4be32]">{status || tr('Votre prochain projet', 'Your next project', 'Tu próximo proyecto')}</p>
        <h2 className="mt-6 font-heading text-4xl font-extrabold leading-[1] tracking-[-.05em] sm:text-6xl">{title}</h2>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to="/reserver-un-appel" className="inline-flex items-center gap-3 rounded-lg bg-[#f4be32] px-7 py-4 text-sm font-extrabold text-[#081a33] transition hover:-translate-y-1 hover:bg-white">{tr('Réserver un appel de 30 min', 'Book a 30-min call', 'Reservar una llamada de 30 min')} <span aria-hidden="true">→</span></Link>
          <Link to={`/projects/${next.slug}`} className="inline-flex items-center rounded-lg border border-white/30 px-7 py-4 text-sm font-extrabold transition hover:bg-white/10">{tr('Projet suivant :', 'Next project:', 'Siguiente proyecto:')}&nbsp;{next.name}</Link>
        </div>
        <Link to="/references" className="mt-8 inline-block text-sm font-semibold text-white/[.75] underline underline-offset-4 hover:text-white">{tr('Toutes les réalisations', 'All projects', 'Todos los proyectos')}</Link>
      </div>
    </section>
  );
}

export default ProjectCta;
