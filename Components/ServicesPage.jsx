import React from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import { useLanguage } from './language-state';
import { SITE_URL } from './site';

const services = [
  {
    id: 'ai', label: 'IA & automatisation',
    title: 'Moins de tâches répétées. Plus de temps utile.',
    description: 'L’IA intervient seulement lorsqu’elle améliore un processus identifiable : retrouver une information, traiter un document, assister une décision ou automatiser une suite d’actions.',
    situations: ['Des données difficiles à exploiter', 'Des tâches manuelles qui prennent chaque semaine', 'Une information métier dispersée'],
    deliverables: ['Étude de faisabilité', 'Prototype sur vos données', 'Déploiement sécurisé'],
  },
  {
    id: 'web', label: 'Web & plateformes',
    title: 'Des produits web qui font avancer l’activité.',
    description: 'Site vitrine, boutique en ligne ou outil interne : chaque page est dessinée autour de ce que vos clients ou vos équipes doivent faire.',
    situations: ['Un site qui ne transforme pas assez', 'Des opérations réparties entre plusieurs outils', 'Un produit devenu difficile à faire évoluer'],
    deliverables: ['Cadrage fonctionnel', 'UX/UI sur mesure', 'Développement et mise en ligne'],
  },
  {
    id: 'mobile', label: 'Applications mobiles',
    title: 'Le bon outil, directement sur le terrain.',
    description: 'Des applications iPhone et Android rapides à comprendre, fiables dans l’usage quotidien et connectées au reste de votre système.',
    situations: ['Des équipes mobiles encore dépendantes du papier', 'Un service client à rendre plus accessible', 'Un parcours web mal adapté au terrain'],
    deliverables: ['Parcours et prototype', 'Application iPhone et Android', 'Publication et suivi'],
  },
];

const faqs = [
  ['Faut-il déjà avoir un cahier des charges ?', 'Non. Le cadrage sert précisément à transformer un besoin, un problème ou une idée en périmètre concret.'],
  ['Combien de temps faut-il pour lancer un produit ?', 'Cela dépend du périmètre et du niveau d’incertitude. Après le cadrage, vous recevez un plan découpé en étapes et en livrables identifiables.'],
  ['Pouvez-vous reprendre un produit existant ?', 'Oui. Un audit du produit, du code et des usages permet d’identifier ce qui doit être conservé, corrigé ou reconstruit.'],
  ['Combien ça coûte ?', 'Le prix dépend du périmètre. Après le premier appel, vous recevez une proposition écrite avec les étapes, les délais et le prix.'],
  ['À qui appartient le code ?', 'À vous. Le code et les accès vous sont remis à la livraison.'],
  ['Et après la mise en ligne ?', 'La maintenance et les évolutions peuvent être prévues dès le départ ou ajoutées ensuite, avec un prix défini à l’avance.'],
  ['Avec qui vais-je travailler ?', 'KODELUME reste votre interlocuteur direct du cadrage à la livraison. Les décisions et l’avancement sont partagés sans intermédiaire.'],
];

const serviceCopy = {
  en: [
    ['AI & automation', 'Less repetitive work. More useful time.', 'AI is used only when it improves a clear process: finding information, handling documents, supporting decisions or automating a workflow.', ['Data that is difficult to use', 'Manual tasks repeated every week', 'Business knowledge scattered across systems'], ['Feasibility study', 'Prototype on your data', 'Secure deployment']],
    ['Web & platforms', 'Web products that move the business forward.', 'Showcase site, online shop or internal tool: every page is designed around what your customers or teams need to do.', ['A website that does not convert enough', 'Operations scattered across several tools', 'A product that is difficult to evolve'], ['Functional scope', 'Custom UX/UI', 'Development and launch']],
    ['Mobile applications', 'The right tool, right where work happens.', 'iPhone and Android applications that are easy to understand, reliable every day and connected to the rest of your system.', ['Mobile teams still relying on paper', 'A customer service that should be more accessible', 'A web journey poorly suited to field use'], ['Journey and prototype', 'iPhone and Android app', 'Publishing and monitoring']],
  ],
  es: [
    ['IA y automatización', 'Menos tareas repetitivas. Más tiempo útil.', 'La IA interviene solo cuando mejora un proceso claro: buscar información, procesar documentos, apoyar decisiones o automatizar acciones.', ['Datos difíciles de explotar', 'Tareas manuales repetidas cada semana', 'Conocimiento de negocio disperso'], ['Estudio de viabilidad', 'Prototipo con tus datos', 'Despliegue seguro']],
    ['Web y plataformas', 'Productos web que hacen avanzar el negocio.', 'Sitio vitrina, tienda online o herramienta interna: cada página se diseña según lo que tus clientes o equipos necesitan hacer.', ['Un sitio que no convierte lo suficiente', 'Operaciones repartidas entre varias herramientas', 'Un producto difícil de evolucionar'], ['Definición funcional', 'UX/UI a medida', 'Desarrollo y lanzamiento']],
    ['Aplicaciones móviles', 'La herramienta adecuada, allí donde se trabaja.', 'Aplicaciones iPhone y Android fáciles de entender, fiables y conectadas al resto de tu sistema.', ['Equipos móviles que aún dependen del papel', 'Un servicio al cliente que debe ser más accesible', 'Un recorrido web poco adaptado al terreno'], ['Recorrido y prototipo', 'Aplicación multiplataforma', 'Publicación y seguimiento']],
  ],
};

const faqCopy = {
  en: [['Do I need a specification first?', 'No. Discovery turns a need, problem or idea into a concrete scope.'], ['How long does a product take to launch?', 'It depends on scope and uncertainty. After discovery, you receive a staged plan with clear deliverables.'], ['Can you take over an existing product?', 'Yes. A product, code and usage audit identifies what to keep, fix or rebuild.'], ['How much does it cost?', 'The price depends on scope. After the first call, you receive a written proposal with stages, timeline and price.'], ['Who owns the code?', 'You do. Code and access are handed over on delivery.'], ['What happens after launch?', 'Maintenance and improvements can be planned from the start or added later, at a price agreed in advance.'], ['Who will I work with?', 'KODELUME remains your direct contact from discovery to delivery, without intermediaries.']],
  es: [['¿Necesito un pliego de requisitos?', 'No. La definición convierte una necesidad, problema o idea en un alcance concreto.'], ['¿Cuánto tarda el lanzamiento?', 'Depende del alcance y la incertidumbre. Después de la definición, recibes un plan por etapas y entregables claros.'], ['¿Puedes retomar un producto existente?', 'Sí. Una auditoría permite decidir qué conservar, corregir o reconstruir.'], ['¿Cuánto cuesta?', 'El precio depende del alcance. Tras la primera llamada, recibes una propuesta escrita con etapas, plazos y precio.'], ['¿De quién es el código?', 'Tuyo. El código y los accesos se entregan al finalizar.'], ['¿Y después del lanzamiento?', 'El mantenimiento y las mejoras pueden preverse desde el principio o añadirse después, con un precio acordado de antemano.'], ['¿Con quién trabajaré?', 'KODELUME es tu contacto directo desde la definición hasta la entrega, sin intermediarios.']],
};

function ServicesPage() {
  const { language, translate: tr } = useLanguage();
  const copy = serviceCopy[language];
  const items = copy
    ? services.map((service, index) => ({ ...service, label: copy[index][0], title: copy[index][1], description: copy[index][2], situations: copy[index][3], deliverables: copy[index][4] }))
    : services;
  const questions = faqCopy[language] || faqs;
  return (
    <div>
      <Seo title={tr('Agents IA, sites web et applications mobiles | Kodelume', 'AI agents, websites and mobile apps | Kodelume', 'Agentes de IA, webs y aplicaciones móviles | Kodelume')} description={tr('Agents IA et automatisation, sites web, e-commerce et applications mobiles sur mesure pour les PME et les indépendants.', 'AI agents and automation, websites, e-commerce and custom mobile apps for small businesses and independents.', 'Agentes de IA y automatización, sitios web, e-commerce y aplicaciones móviles a medida para pymes e independientes.')} path="/expertise" schema={{ '@context': 'https://schema.org', '@type': 'Service', name: tr('Agents IA, sites web et applications mobiles', 'AI agents, websites and mobile apps', 'Agentes de IA, webs y aplicaciones móviles'), provider: { '@type': 'Organization', name: 'Kodelume', url: SITE_URL }, areaServed: 'France' }} />
      <section className="page-head">
        <div className="wrap">
          <h1>{tr('On part de votre problème, pas de la technologie', 'We start with your problem, not the technology', 'Partimos de tu problema, no de la tecnología')}</h1>
          <p>{tr('Trois services, un seul interlocuteur du premier croquis à la mise en ligne.', 'Three services, one contact from first sketch to launch.', 'Tres servicios, un solo interlocutor del primer boceto al lanzamiento.')}</p>
        </div>
      </section>
      {items.map((service) => (
        <section key={service.id} id={service.id} className={`service service-${service.id}`}>
          <div className="wrap">
            <div className="service-intro"><h2>{service.label}</h2><p className="service-title">{service.title}</p><p>{service.description}</p></div>
            <div className="service-lists">
              <div><h3>{tr('Utile si vous avez', 'Useful if you have', 'Útil si tienes')}</h3><ul>{service.situations.map((item) => <li key={item}>{item}</li>)}</ul></div>
              <div><h3>{tr('Ce que vous recevez', 'What you get', 'Lo que recibes')}</h3><ul>{service.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></div>
            </div>
          </div>
        </section>
      ))}
      <section className="wrap faq">
        <h2>{tr('Questions fréquentes', 'Common questions', 'Preguntas frecuentes')}</h2>
        <div>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      <section className="wrap service-freelance"><p>{tr('Vous cherchez plutôt un renfort dans votre équipe ?', 'Looking for someone to join your team instead?', '¿Buscas más bien un refuerzo para tu equipo?')} <Link to="/missions-freelance" className="text-link">{tr('Voir les missions freelance', 'See freelance work', 'Ver las misiones freelance')}</Link></p></section>
    </div>
  );
}

export default ServicesPage;
