import React from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import { useLanguage } from './language-state';

function MissionsPage() {
  const { translate: tr } = useLanguage();
  const areas = [
    [tr('Développement fullstack', 'Full-stack development', 'Desarrollo fullstack'), tr('Construire ou faire évoluer une application web ou mobile.', 'Build or extend a web or mobile application.', 'Crear o hacer evolucionar una aplicación web o móvil.'), 'React · Java · Python'],
    [tr('IA générative', 'Generative AI', 'IA generativa'), tr('Assistants reliés à une base documentaire et agents capables d’exécuter des tâches.', 'Assistants connected to a knowledge base, and agents that carry out tasks.', 'Asistentes conectados a una base documental y agentes que ejecutan tareas.'), 'RAG · LLM · AI agents'],
    [tr('DevOps & automatisation', 'DevOps & automation', 'DevOps y automatización'), tr('Fiabiliser les livraisons et la mise en production sur le cloud.', 'Make releases and cloud deployments more reliable.', 'Hacer más fiables las entregas y el despliegue en la nube.'), 'CI/CD · Docker · Cloud'],
    [tr('Accompagnement des équipes', 'Team enablement', 'Acompañamiento de equipos'), tr('Aider vos équipes à prendre en main les outils mis en place.', 'Help your teams adopt the tools that are put in place.', 'Ayudar a tus equipos a adoptar las herramientas implantadas.'), tr('Prise en main · Documentation', 'Onboarding · Documentation', 'Formación · Documentación')],
  ];
  const steps = [
    [tr('Vous décrivez la mission', 'You describe the assignment', 'Describes la misión'), tr('Contexte, stack, durée et mode de travail.', 'Context, stack, duration and working mode.', 'Contexto, tecnologías, duración y modalidad.')],
    [tr('On vérifie l’adéquation', 'We check the fit', 'Comprobamos el encaje'), tr('Un appel de 30 minutes. Si ce n’est pas le bon profil, on vous le dit.', 'A 30-minute call. If the fit is wrong, we say so.', 'Una llamada de 30 minutos. Si no encaja, te lo decimos.')],
    [tr('On démarre', 'We start', 'Empezamos'), tr('Un périmètre, un tarif et une date de début, par écrit.', 'A scope, a rate and a start date, in writing.', 'Un alcance, una tarifa y una fecha de inicio, por escrito.')],
  ];
  return (
    <div className="page-enter bg-[#faf9f5] text-[#081a33]">
      <Seo title={tr('Missions freelance : React, Java, Python, IA et DevOps — KODELUME', 'Freelance assignments: React, Java, Python, AI and DevOps — KODELUME', 'Misiones freelance: React, Java, Python, IA y DevOps — KODELUME')} description={tr('Kodelume renforce vos équipes techniques en mission freelance : développement fullstack, IA générative, CI/CD et Docker.', 'Kodelume supports your technical teams on freelance assignments: full-stack development, generative AI, CI/CD and Docker.', 'Kodelume refuerza tus equipos técnicos: desarrollo fullstack, IA generativa, CI/CD y Docker.')} path="/missions-freelance" />

      <section className="border-b border-[#081a33]/10 bg-[#f3f1eb] px-5 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-24 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[.2em] text-[#8a6818]"><span className="h-2.5 w-2.5 bg-[#f4be32]" aria-hidden="true" />{tr('Missions freelance', 'Freelance assignments', 'Misiones freelance')}</p>
          <h1 className="mt-7 max-w-5xl font-heading text-[clamp(2.7rem,8vw,6.4rem)] font-extrabold leading-[.94] tracking-[-.055em]">{tr('Besoin d’un renfort', 'Need extra', '¿Necesitas refuerzo')}<br /><span className="kl-accent">{tr('technique ?', 'technical hands?', 'técnico?')}</span></h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#274363]/[.85]">{tr('Kodelume intervient directement dans vos équipes, pour un projet précis ou sur la durée.', 'Kodelume works directly within your teams, for a specific project or over time.', 'Kodelume se integra directamente en tus equipos, para un proyecto concreto o a largo plazo.')}</p>
          <Link to="/reserver-un-appel?type=mission" className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#081a33] px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#f4be32] hover:text-[#081a33]">{tr('Proposer une mission', 'Propose an assignment', 'Proponer una misión')} <span aria-hidden="true">→</span></Link>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="font-heading text-4xl font-extrabold leading-[1] tracking-[-.05em] sm:text-6xl">{tr('Domaines d’intervention.', 'Areas of work.', 'Áreas de intervención.')}</h2>
          <div className="mt-12 border-t border-[#081a33]/20">
            {areas.map(([title, text, stack], index) => (
              <article key={title} className="grid gap-3 border-b border-[#081a33]/20 py-8 lg:grid-cols-[3rem_1fr_1.2fr_.8fr] lg:items-baseline lg:gap-8">
                <span className="font-mono text-xs font-bold text-[#8a6818]">0{index + 1}</span>
                <h3 className="font-heading text-2xl font-extrabold tracking-[-.035em]">{title}</h3>
                <p className="leading-7 text-[#274363]/[.85]">{text}</p>
                <p className="font-mono text-xs font-bold lg:text-right">{stack}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#081a33] px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="font-heading text-4xl font-extrabold leading-[1] tracking-[-.05em] sm:text-6xl">{tr('Comment ça démarre.', 'How it starts.', 'Cómo empieza.')}</h2>
          <ol className="mt-12 grid gap-10 border-t border-white/25 pt-8 lg:grid-cols-3">
            {steps.map(([title, text], index) => <li key={title}><span className="font-mono text-xs font-bold text-[#f4be32]">0{index + 1}</span><h3 className="mt-4 font-heading text-xl font-extrabold">{title}</h3><p className="mt-3 leading-7 text-white/75">{text}</p></li>)}
          </ol>
          <Link to="/reserver-un-appel?type=mission" className="mt-12 inline-flex items-center gap-3 rounded-lg bg-[#f4be32] px-7 py-4 text-sm font-extrabold text-[#081a33] transition hover:-translate-y-1 hover:bg-white">{tr('Réserver un appel de 30 min', 'Book a 30-min call', 'Reservar una llamada de 30 min')} <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
}

export default MissionsPage;
