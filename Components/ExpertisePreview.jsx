import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from './language-state';

function ArrowIcon({ className = 'h-4 w-4' }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

const getServices = (tr) => [
  {
    number: '01',
    anchor: 'ai',
    featured: true,
    title: tr('Agents IA & automatisation', 'AI agents & automation', 'Agentes IA y automatización'),
    pitch: tr('Des assistants qui traitent les tâches répétitives à votre place, branchés sur les outils que vous utilisez déjà.', 'Assistants that handle repetitive work for you, plugged into the tools you already use.', 'Asistentes que se encargan de las tareas repetitivas, conectados a tus herramientas.'),
    deliverables: [
      tr('Agents connectés à vos outils', 'Agents connected to your tools', 'Agentes conectados a tus herramientas'),
      tr('Chatbot sur vos propres documents', 'Chatbot over your own documents', 'Chatbot sobre tus documentos'),
      tr('Tâches automatisées de bout en bout', 'End-to-end automated workflows', 'Flujos automatizados de principio a fin'),
    ],
    tags: [tr('Assistants', 'Assistants', 'Asistentes'), tr('Documents', 'Documents', 'Documentos'), tr('Automatisation', 'Automation', 'Automatización')],
  },
  {
    number: '02',
    anchor: 'web',
    title: tr('Sites & plateformes web', 'Websites & web platforms', 'Sitios y plataformas web'),
    pitch: tr('Un site ou une plateforme qui charge vite et qui aide vos visiteurs à vous contacter ou à acheter.', 'A site or platform that loads fast and helps visitors contact you or buy.', 'Un sitio o plataforma rápido que ayuda a tus visitantes a contactarte o comprar.'),
    deliverables: [
      tr('Site vitrine, boutique ou outil métier', 'Showcase site, online shop or business tool', 'Sitio vitrina, tienda o herramienta interna'),
      tr('Rapide et bien préparé pour Google', 'Fast and well prepared for Google', 'Rápido y bien preparado para Google'),
      tr('Back-office simple à gérer', 'Easy-to-manage back office', 'Back-office fácil de gestionar'),
    ],
    tags: [tr('Site vitrine', 'Showcase site', 'Sitio vitrina'), 'E-commerce', tr('Outil métier', 'Business tool', 'Herramienta interna')],
  },
  {
    number: '03',
    anchor: 'mobile',
    title: tr('Applications mobiles', 'Mobile apps', 'Aplicaciones móviles'),
    pitch: tr('Une app iOS et Android publiée sur les stores, que vos clients ont envie de rouvrir.', 'An iOS and Android app, live on the stores, that customers actually come back to.', 'Una app iOS y Android publicada en las tiendas, que tus clientes quieren volver a abrir.'),
    deliverables: [
      tr('Une seule app pour iPhone et Android', 'One app for iPhone and Android', 'Una sola app para iPhone y Android'),
      tr('Notifications, paiements, comptes', 'Notifications, payments, accounts', 'Notificaciones, pagos, cuentas'),
      tr('Publication App Store & Play Store', 'App Store & Play Store release', 'Publicación en App Store y Play Store'),
    ],
    tags: ['iPhone', 'Android'],
  },
];

function ExpertisePreview() {
  const { translate: tr } = useLanguage();
  const services = getServices(tr);

  return (
    <section className="py-24 sm:py-32" id="expertise-preview">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#8a6818]">01 / {tr('Nos expertises', 'Our expertise', 'Nuestra experiencia')}</p>
            <h2 className="mt-7 font-heading text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] sm:text-6xl">
              {tr('De l’idée au produit,', 'From idea to product,', 'De la idea al producto,')}<br />
              <span className="kl-accent">{tr('sans perdre le cap.', 'without losing direction.', 'sin perder el rumbo.')}</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-[#274363]/[.85] lg:pb-2">
            {tr('Trois métiers, un seul interlocuteur : la stratégie, le design et le code avancent ensemble.', 'Three crafts, one point of contact: strategy, design and code move forward together.', 'Tres oficios, un solo interlocutor: estrategia, diseño y código avanzan juntos.')}
          </p>
        </div>

        <ol className="xe mt-14 sm:mt-16">
          {services.map(({ number, anchor, featured, title, pitch, deliverables, tags }) => (
            <li key={number} className={`xe__row ${featured ? 'xe__row--featured' : ''}`}>
              <Link to={`/expertise#${anchor}`} className="xe__link group">
                <span className="xe__num">{number}</span>

                <div className="xe__head">
                  {featured && <span className="xe__flag">{tr('Spécialité', 'Specialty', 'Especialidad')}</span>}
                  <h3 className="xe__title">{title}</h3>
                  <p className="xe__tags">{tags.join(' / ')}</p>
                </div>

                <div className="xe__detail">
                  <p className="xe__pitch">{pitch}</p>
                  <ul className="xe__deliv">
                    {deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <span className="xe__cta">
                    {tr('Découvrir', 'Explore', 'Descubrir')}
                    <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>

                <span className="xe__bar" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default ExpertisePreview;
