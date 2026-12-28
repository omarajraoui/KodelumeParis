import React from 'react';
import { Link } from 'react-router-dom';
import skyHero from '../src/assets/kodelume-sky-hero.jpg';
import KodelumeLogo from './KodelumeLogo';
import Seo from './Seo';
import DeliverySystem from './DeliverySystem';
import ExpertisePreview from './ExpertisePreview';
import { useLanguage } from './language-state';
import { CONTACT_EMAIL, SITE_URL } from './site';

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

function Home() {
  const { translate: tr } = useLanguage();
  return (
    <div className="home-page page-enter bg-white text-[#081a33]">
      <Seo
        title={tr('KODELUME — Développement web, applications mobiles et IA', 'KODELUME — Web development, mobile applications and AI', 'KODELUME — Desarrollo web, aplicaciones móviles e IA')}
        description={tr('KODELUME conçoit et développe des sites web, plateformes métier, applications mobiles et automatisations IA sur mesure pour les entreprises.', 'KODELUME designs and builds custom websites, business platforms, mobile applications and AI automations.', 'KODELUME diseña y desarrolla sitios web, plataformas empresariales, aplicaciones móviles y automatizaciones de IA a medida.')}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'KODELUME',
          url: SITE_URL,
          logo: `${SITE_URL}/kodelume-mark.png`,
          email: CONTACT_EMAIL,
          description: 'Studio indépendant de conception et développement de produits web, mobiles et IA sur mesure.',
          areaServed: 'France',
        }}
      />
      <section
        className="relative min-h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${skyHero})` }}
      >
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-white/5 to-white" />
          <div className="relative mx-auto flex min-h-screen max-w-[1440px] flex-col items-center px-5 pb-14 pt-32 text-center sm:px-10 sm:pt-44 lg:px-16">
            <p className="flex items-center gap-3 border-b border-[#081a33]/20 pb-3 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#081a33]/[.85]"><span className="h-2.5 w-2.5 bg-[#f4be32]" aria-hidden="true" />{tr('Studio produit indépendant', 'Independent product studio', 'Estudio de producto independiente')}</p>

            <h1 className="mt-8 max-w-5xl font-heading text-[clamp(2.4rem,6.4vw,5.6rem)] font-extrabold leading-[0.96] tracking-[-0.06em] text-[#06142f] sm:mt-9">
              {tr('Des outils', 'Digital', 'Herramientas')} <span className="whitespace-nowrap">{tr('digitaux', 'tools', 'digitales')} <span className="inline-flex translate-y-1 sm:translate-y-3"><KodelumeLogo variant="lamp" decorative className="h-9 w-9 drop-shadow-[0_8px_16px_rgba(23,107,255,0.14)] sm:h-16 sm:w-16" /></span></span><br className="hidden sm:block" /> {tr('qui font gagner du temps à votre entreprise.', 'that save your business time.', 'que ahorran tiempo a tu empresa.')}
            </h1>

            <p className="mt-7 max-w-2xl text-base font-medium leading-7 text-[#274363]/[.85] sm:text-lg">
              {tr('Agents IA, sites et applications mobiles, conçus sur mesure pour les PME et les indépendants.', 'AI agents, websites and mobile apps, custom-built for small businesses and independents.', 'Agentes de IA, sitios web y aplicaciones móviles a medida para pymes e independientes.')}
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Link to="/reserver-un-appel" className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#081a33] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(8,26,51,0.16)] transition hover:-translate-y-1 hover:bg-[#f4be32] hover:text-[#081a33]">
                {tr('Réserver un appel de 30 min', 'Book a 30-min call', 'Reservar una llamada de 30 min')} <ArrowIcon />
              </Link>
              <Link to="/expertise" className="inline-flex items-center justify-center rounded-lg border border-[#081a33]/10 bg-[#faf9f5]/72 px-6 py-3.5 text-sm font-extrabold shadow-[0_8px_20px_rgba(8,26,51,0.06)] backdrop-blur-xl transition hover:bg-[#faf9f5]">
                {tr('Voir nos services', 'See our services', 'Ver nuestros servicios')}
              </Link>
            </div>

            <div className="mt-14">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#274363]/[.85]">{tr('Une vision, trois expertises', 'One vision, three areas of expertise', 'Una visión, tres especialidades')}</p>
              <div className="mt-5 flex flex-col items-center gap-2.5 text-sm font-extrabold text-[#081a33]/[.85] sm:flex-row sm:gap-x-12 sm:text-base">
                <span>{tr('IA & automatisation', 'AI & automation', 'IA y automatización')}</span><span>{tr('Sites & e-commerce', 'Websites & e-commerce', 'Sitios y e-commerce')}</span><span>{tr('Applications mobiles', 'Mobile applications', 'Aplicaciones móviles')}</span>
              </div>
            </div>

        </div>
      </section>

      <ExpertisePreview />

      <section id="methode" className="scroll-mt-24 bg-[#f3f1eb] py-20 sm:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:items-start lg:gap-14">
          <div className="text-center lg:sticky lg:top-36 lg:text-left">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#8a6818]">02 / {tr('La méthode', 'Method', 'Método')}</p>
            <h2 className="mt-7 font-heading text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] sm:text-6xl">{tr('Une méthode claire,', 'A clear method,', 'Un método claro,')}<br /><span className="kl-accent">{tr('pas une boîte noire.', 'not a black box.', 'no una caja negra.')}</span></h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-[#274363]/[.85] sm:text-lg sm:leading-8 lg:mx-0">{tr('Chaque étape produit une décision, un livrable et un signal de validation. Vous savez ce qui avance, pourquoi, et ce qui vient ensuite.', 'Every stage produces a decision, a deliverable and a validation signal. You know what is moving forward, why, and what comes next.', 'Cada etapa produce una decisión, un entregable y una señal de validación. Sabes qué avanza, por qué y qué viene después.')}</p>
            <Link to="/reserver-un-appel" className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#081a33] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(8,26,51,0.16)] transition hover:-translate-y-1 hover:bg-[#f4be32] hover:text-[#081a33]">
              {tr('Commencer par le cadrage', 'Start with scoping', 'Empezar por la definición')} <ArrowIcon />
            </Link>
          </div>
          <DeliverySystem />
          </div>
        </div>
      </section>

      <section id="kodelume" className="scroll-mt-24 px-5 py-20 sm:px-10 sm:py-32 lg:px-16">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#8a6818]">03 / {tr('Qui sommes-nous', 'Who we are', 'Quiénes somos')}</p>
            <h2 className="mt-7 font-heading text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] sm:text-6xl">{tr('Un studio indépendant,', 'An independent studio,', 'Un estudio independiente,')}<br /><span className="kl-accent">{tr('basé à Paris.', 'based in Paris.', 'en París.')}</span></h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#274363]/[.85]">{tr('Kodelume conçoit des sites, des applications et des agents IA pour les PME et les indépendants. Vous gardez le même interlocuteur du premier échange à la mise en ligne, puis pour aider vos équipes à prendre l’outil en main.', 'Kodelume builds websites, apps and AI agents for small businesses and independents. You keep the same contact from the first call to launch, and then to help your team adopt the tool.', 'Kodelume crea sitios, aplicaciones y agentes de IA para pymes e independientes. Mantienes el mismo interlocutor desde la primera llamada hasta el lanzamiento, y después para ayudar a tu equipo a adoptar la herramienta.')}</p>
          </div>
          <aside className="flex flex-col items-start justify-between gap-10 bg-[#081a33] p-8 text-white sm:p-10">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#f4be32]">{tr('Missions freelance', 'Freelance assignments', 'Misiones freelance')}</p>
              <h3 className="mt-5 font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.04em]">{tr('Besoin d’un renfort technique ?', 'Need extra technical hands?', '¿Necesitas refuerzo técnico?')}</h3>
              <p className="mt-5 leading-7 text-white/75">{tr('Kodelume intervient aussi dans vos équipes : développement, IA générative et DevOps.', 'Kodelume also works within your teams: development, generative AI and DevOps.', 'Kodelume también se integra en tus equipos: desarrollo, IA generativa y DevOps.')}</p>
            </div>
            <Link to="/missions-freelance" className="inline-flex items-center gap-3 rounded-lg bg-[#f4be32] px-6 py-3.5 text-sm font-extrabold text-[#081a33] transition hover:-translate-y-1 hover:bg-white">{tr('Voir les missions', 'See how it works', 'Ver las misiones')} <ArrowIcon /></Link>
          </aside>
        </div>
      </section>

      <section id="contact" className="bg-[#081a33] px-6 py-24 text-white sm:px-10 sm:py-32">
        <div className="relative mx-auto max-w-[1280px] text-center">
          <div className="relative mx-auto max-w-4xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/[.72]">04 / {tr('Votre prochain projet', 'Your next project', 'Tu próximo proyecto')}</p>
            <h2 className="mt-7 font-heading text-4xl font-extrabold leading-[1] tracking-[-0.05em] sm:text-7xl">{tr('Un projet à cadrer ? Parlons-en simplement.', 'A project to scope? Let’s talk it through.', '¿Un proyecto por definir? Hablemos.')}</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/[.72]">{tr('Un échange de 30 minutes suffit pour clarifier votre besoin et identifier la meilleure prochaine étape.', 'A 30-minute conversation is enough to clarify your needs and identify the best next step.', 'Una conversación de 30 minutos basta para aclarar tus necesidades e identificar el mejor siguiente paso.')}</p>
            <div className="mt-9 flex flex-col items-center gap-5">
              <Link to="/reserver-un-appel" className="inline-flex items-center gap-3 rounded-lg bg-[#f4be32] px-7 py-4 text-sm font-extrabold text-[#081a33] transition duration-300 hover:-translate-y-1 hover:bg-white">{tr('Réserver un appel de 30 min', 'Book a 30-min call', 'Reservar una llamada de 30 min')} <ArrowIcon /></Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm font-semibold text-white/75 underline underline-offset-4 hover:text-white">{CONTACT_EMAIL}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
