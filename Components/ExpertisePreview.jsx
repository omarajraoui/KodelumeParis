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

function CheckIcon() {
  return (
    <svg aria-hidden="true" className="mt-[3px] h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/* ---------- Mini product previews (pure HTML/CSS, no images) ---------- */

function WebPreview({ tr }) {
  return (
    <div className="xp-preview" aria-hidden="true">
      <div className="xp-browser">
        <div className="xp-browser__bar"><i /><i /><i /><span>votre-site.fr</span></div>
        <div className="xp-browser__body">
          <div className="xp-line w-[30%] !h-[5px] !bg-[#a27610]/50" />
          <div className="mt-2.5 xp-line xp-line--title w-[78%]" />
          <div className="mt-1.5 xp-line xp-line--title w-[56%]" />
          <div className="mt-3 xp-line w-[66%]" />
          <div className="mt-4 flex items-center gap-2">
            <span className="xp-btn">{tr('Demander un devis', 'Get a quote', 'Pedir presupuesto')}</span>
            <span className="xp-btn xp-btn--ghost">{tr('Catalogue', 'Catalog', 'Catálogo')}</span>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="xp-tile" /><div className="xp-tile" /><div className="xp-tile" />
          </div>
        </div>
      </div>
      <div className="xp-badge xp-float right-3 top-3"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />SEO · Responsive</div>
    </div>
  );
}

function AiPreview({ tr }) {
  return (
    <div className="xp-preview xp-preview--dark" aria-hidden="true">
      <div className="flex flex-col gap-2 p-4">
        <div className="xp-bubble xp-bubble--user">{tr('Où en est la commande #2481 ?', 'Where is order #2481?', '¿Dónde está el pedido #2481?')}</div>
        <div className="xp-bubble xp-bubble--agent">
          <span className="xp-agent-tag">{tr('Agent KODELUME', 'KODELUME agent', 'Agente KODELUME')}</span>
          {tr('Expédiée ce matin. Suivi envoyé au client et CRM mis à jour.', 'Shipped this morning. Tracking sent to the customer, CRM updated.', 'Enviado esta mañana. Seguimiento enviado y CRM actualizado.')}
        </div>
        <div className="xp-typing"><i /><i /><i /></div>
      </div>
      <div className="xp-tools">
        {['Gmail', 'Notion', 'Shopify', 'Sheets'].map((tool) => <span key={tool}>{tool}</span>)}
      </div>
    </div>
  );
}

function MobilePreview({ tr }) {
  return (
    <div className="xp-preview" aria-hidden="true">
      <div className="xp-phone">
        <div className="xp-phone__notch" />
        <div className="px-3 pt-5">
          <div className="xp-line xp-line--title w-[60%]" />
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <div className="xp-card xp-card--accent" /><div className="xp-card" />
          </div>
          <div className="mt-2 flex flex-col gap-1.5">
            <div className="xp-row"><i /><div className="xp-line w-[70%]" /></div>
            <div className="xp-row"><i /><div className="xp-line w-[52%]" /></div>
          </div>
        </div>
        <div className="xp-phone__tabbar"><i className="is-active" /><i /><i /><i /></div>
      </div>
      <div className="xp-toast xp-float">
        <span className="xp-toast__icon" />
        <div>
          <b>{tr('Réservation confirmée', 'Booking confirmed', 'Reserva confirmada')}</b>
          <small>{tr('à l’instant', 'just now', 'ahora mismo')}</small>
        </div>
      </div>
      <div className="xp-badge left-3 bottom-3">iOS · Android</div>
    </div>
  );
}

/* ---------- Section ---------- */

function ExpertisePreview() {
  const { translate: tr } = useLanguage();

  const services = [
    {
      number: '01',
      anchor: 'web',
      title: tr('Sites & plateformes web', 'Websites & web platforms', 'Sitios y plataformas web'),
      pitch: tr('Un site ou une plateforme qui charge vite, se trouve sur Google et transforme les visites en demandes.', 'A site or platform that loads fast, ranks on Google and turns visits into enquiries.', 'Un sitio o plataforma rápido, visible en Google y que convierte visitas en solicitudes.'),
      deliverables: [
        tr('Site vitrine, e-commerce ou SaaS', 'Showcase site, e-commerce or SaaS', 'Sitio vitrina, e-commerce o SaaS'),
        tr('SEO technique & performances', 'Technical SEO & performance', 'SEO técnico y rendimiento'),
        tr('Back-office simple à gérer', 'Easy-to-manage back office', 'Back-office fácil de gestionar'),
      ],
      tags: ['React', 'Node.js', 'Shopify'],
      Preview: WebPreview,
    },
    {
      number: '02',
      anchor: 'ai',
      featured: true,
      title: tr('Agents IA & automatisation', 'AI agents & automation', 'Agentes IA y automatización'),
      pitch: tr('Des assistants qui traitent les tâches répétitives à votre place, branchés sur les outils que vous utilisez déjà.', 'Assistants that handle repetitive work for you, plugged into the tools you already use.', 'Asistentes que se encargan de las tareas repetitivas, conectados a tus herramientas.'),
      deliverables: [
        tr('Agents connectés à vos outils', 'Agents connected to your tools', 'Agentes conectados a tus herramientas'),
        tr('Chatbot sur vos propres documents', 'Chatbot over your own documents', 'Chatbot sobre tus documentos'),
        tr('Workflows automatisés de bout en bout', 'End-to-end automated workflows', 'Flujos automatizados de principio a fin'),
      ],
      tags: [tr('IA générative', 'Generative AI', 'IA generativa'), 'RAG', 'n8n'],
      Preview: AiPreview,
    },
    {
      number: '03',
      anchor: 'mobile',
      title: tr('Applications mobiles', 'Mobile apps', 'Aplicaciones móviles'),
      pitch: tr('Une app iOS et Android publiée sur les stores, que vos clients ont envie de rouvrir.', 'An iOS and Android app, live on the stores, that customers actually come back to.', 'Una app iOS y Android publicada en las tiendas, que tus clientes quieren volver a abrir.'),
      deliverables: [
        tr('Une seule base de code iOS + Android', 'One codebase for iOS + Android', 'Un solo código para iOS + Android'),
        tr('Notifications, paiements, comptes', 'Notifications, payments, accounts', 'Notificaciones, pagos, cuentas'),
        tr('Publication App Store & Play Store', 'App Store & Play Store release', 'Publicación en App Store y Play Store'),
      ],
      tags: ['React Native', 'Flutter', 'PWA'],
      Preview: MobilePreview,
    },
  ];

  return (
    <section className="py-24 sm:py-32" id="expertise-preview">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#8a6818]">01 / {tr('Nos expertises', 'Our expertise', 'Nuestra experiencia')}</p>
            <h2 className="mt-7 font-heading text-4xl font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-6xl">
              {tr('De l’idée au produit,', 'From idea to product,', 'De la idea al producto,')}<br />
              <span className="text-[#8a6818]">{tr('sans perdre le cap.', 'without losing direction.', 'sin perder el rumbo.')}</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-[#274363]/75 lg:pb-2">
            {tr('Trois métiers, un seul interlocuteur : la stratégie, le design et le code avancent ensemble.', 'Three crafts, one point of contact: strategy, design and code move forward together.', 'Tres oficios, un solo interlocutor: estrategia, diseño y código avanzan juntos.')}
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {services.map(({ number, anchor, featured, title, pitch, deliverables, tags, Preview }) => (
            <Link
              key={number}
              to={`/expertise#${anchor}`}
              className={`xp-card-link group ${featured ? 'xp-card-link--featured' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-mono text-[11px] font-bold tracking-[0.14em] ${featured ? 'text-[#ffd21c]' : 'text-[#a27610]'}`}>{number}</span>
                {featured && (
                  <span className="rounded-full border border-[#ffd21c]/40 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#ffd21c]">
                    {tr('Spécialité', 'Specialty', 'Especialidad')}
                  </span>
                )}
              </div>

              {React.createElement(Preview, { tr })}

              <h3 className="mt-7 font-heading text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em]">{title}</h3>
              <p className={`mt-3 text-[15px] leading-7 ${featured ? 'text-white/75' : 'text-[#274363]/75'}`}>{pitch}</p>

              <ul className={`mb-7 mt-6 flex flex-col gap-2.5 border-t pt-5 text-sm font-semibold ${featured ? 'border-white/15 text-white/90' : 'border-[#071a3b]/10 text-[#071a3b]/85'}`}>
                {deliverables.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className={featured ? 'text-[#ffd21c]' : 'text-[#a27610]'}><CheckIcon /></span>{item}
                  </li>
                ))}
              </ul>

              <div className={`mt-auto flex items-center justify-between border-t pt-5 ${featured ? 'border-white/15' : 'border-[#071a3b]/10'}`}>
                <span className={`font-mono text-[9px] font-bold uppercase tracking-[0.12em] ${featured ? 'text-white/50' : 'text-[#274363]/55'}`}>{tags.join(' / ')}</span>
                <span className={`xp-cta ${featured ? 'xp-cta--featured' : ''}`}>
                  {tr('Découvrir', 'Explore', 'Descubrir')} <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExpertisePreview;
