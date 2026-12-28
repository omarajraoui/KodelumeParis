import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import { Cloud, CloudBank, PullLamp, StepBulb } from './Drawings';
import { useLanguage } from './language-state';
import { CONTACT_EMAIL, SITE_URL } from './site';

const getTasks = (tr) => [
  {
    task: tr('Répondre toujours aux mêmes e-mails', 'Answering the same emails again and again', 'Responder siempre a los mismos correos'),
    kind: tr('Agent IA', 'AI agent', 'Agente IA'),
    answer: tr('Un assistant lit vos documents et prépare la réponse. Vous relisez, vous corrigez si besoin, vous envoyez.', 'An assistant reads your documents and drafts the reply. You check it, adjust it if needed, and send.', 'Un asistente lee tus documentos y prepara la respuesta. Tú la revisas, la corriges si hace falta y la envías.'),
    first: tr('Rassembler vingt e-mails typiques.', 'Collect twenty typical emails.', 'Reunir veinte correos típicos.'),
  },
  {
    task: tr('Recopier des factures dans un tableur', 'Copying invoices into a spreadsheet', 'Copiar facturas en una hoja de cálculo'),
    kind: tr('Automatisation', 'Automation', 'Automatización'),
    answer: tr('Les factures sont lues à leur arrivée et le tableur se remplit. Les cas douteux vous sont signalés au lieu d’être devinés.', 'Invoices are read as they arrive and the spreadsheet fills in. Doubtful cases are flagged to you, not guessed.', 'Las facturas se leen al llegar y la hoja se rellena. Los casos dudosos se te señalan, no se adivinan.'),
    first: tr('Regarder ensemble dix factures et votre tableur.', 'Look at ten invoices and your spreadsheet together.', 'Mirar juntos diez facturas y tu hoja de cálculo.'),
  },
  {
    task: tr('Prendre les rendez-vous par téléphone', 'Taking appointments over the phone', 'Dar citas por teléfono'),
    kind: tr('Site web', 'Website', 'Sitio web'),
    answer: tr('Vos clients choisissent un créneau libre sur votre site, à toute heure. Votre agenda se met à jour.', 'Customers pick a free slot on your site at any hour. Your calendar updates itself.', 'Tus clientes eligen un hueco libre en tu web a cualquier hora. Tu agenda se actualiza.'),
    first: tr('Lister vos types de rendez-vous et leur durée.', 'List your appointment types and how long they take.', 'Listar tus tipos de cita y su duración.'),
  },
  {
    task: tr('Suivre les interventions sur papier', 'Tracking field jobs on paper', 'Seguir las intervenciones en papel'),
    kind: tr('Application mobile', 'Mobile app', 'Aplicación móvil'),
    answer: tr('Vos équipes remplissent la fiche sur leur téléphone, photos comprises. Le bureau la reçoit sans ressaisie.', 'Your teams fill in the job sheet on their phone, photos included. The office receives it with nothing to retype.', 'Tus equipos rellenan la ficha en el móvil, con fotos. La oficina la recibe sin volver a escribirla.'),
    first: tr('Partir de votre fiche papier actuelle.', 'Start from your current paper form.', 'Partir de tu ficha en papel actual.'),
  },
];

function Tasks({ tr }) {
  const tasks = getTasks(tr);
  const [open, setOpen] = useState(0);
  return (
    <section className="tasks wrap">
      <h2>{tr('Qu’est-ce qui vous prend trop de temps ?', 'What takes up too much of your time?', '¿Qué te quita demasiado tiempo?')}</h2>
      <p className="lead">{tr('Quatre exemples de ce que Kodelume peut construire.', 'Four examples of what Kodelume can build.', 'Cuatro ejemplos de lo que Kodelume puede construir.')}</p>
      <ul className="task-list">
        {tasks.map(({ task, kind, answer, first }, index) => {
          const isOpen = open === index;
          return (
            <li key={index} className={isOpen ? 'is-open' : ''}>
              <h3><button type="button" aria-expanded={isOpen} aria-controls={`task-${index}`} onClick={() => setOpen(isOpen ? -1 : index)}><span>{task}</span><span className="task-sign" aria-hidden="true" /></button></h3>
              <div id={`task-${index}`} className="task-body" inert={!isOpen}>
                <div><div className="task-grid">
                  <p className="task-answer">{answer}</p>
                  <dl><dt>{tr('Ce que c’est', 'What it is', 'Qué es')}</dt><dd>{kind}</dd><dt>{tr('Pour commencer', 'To start', 'Para empezar')}</dt><dd>{first}</dd></dl>
                </div></div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function HomePage() {
  const { translate: tr } = useLanguage();
  const [night, setNight] = useState(false);
  const steps = [
    [tr('On cadre', 'We scope', 'Definimos'), tr('Votre besoin, vos contraintes, et ce qu’il faut faire en premier.', 'Your need, your constraints, and what to do first.', 'Tu necesidad, tus límites y qué hacer primero.')],
    [tr('On dessine', 'We design', 'Diseñamos'), tr('Un prototype à essayer avant d’écrire le code.', 'A prototype to try before any code is written.', 'Un prototipo que probar antes de escribir código.')],
    [tr('On construit', 'We build', 'Construimos'), tr('Par étapes courtes, avec une démonstration à chaque fois.', 'In short stages, with a demo each time.', 'Por etapas cortas, con una demostración cada vez.')],
    [tr('On allume', 'We switch it on', 'Encendemos'), tr('Mise en ligne, prise en main par vos équipes et documentation.', 'Launch, handover to your team and documentation.', 'Lanzamiento, formación de tu equipo y documentación.')],
  ];

  return (
    <div className="home">
      <Seo
        title={tr('Kodelume, agents IA, sites et applications pour les PME', 'Kodelume, AI agents, websites and apps for small businesses', 'Kodelume, agentes de IA, webs y apps para pymes')}
        description={tr('Kodelume conçoit des agents IA, des sites web et des applications mobiles sur mesure pour les PME et les indépendants. Studio indépendant à Paris.', 'Kodelume builds custom AI agents, websites and mobile apps for small businesses and independents. Independent studio in Paris.', 'Kodelume crea agentes de IA, sitios web y aplicaciones móviles a medida para pymes e independientes. Estudio independiente en París.')}
        schema={{ '@context': 'https://schema.org', '@type': 'Organization', name: 'Kodelume', url: SITE_URL, logo: `${SITE_URL}/kodelume-mark.png`, email: CONTACT_EMAIL, areaServed: 'France' }}
      />

      <section className={`sky ${night ? 'is-night' : ''}`}>
        <Cloud className="cloud cloud-a" /><Cloud className="cloud cloud-b" />
        <svg className="stars" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M90 120v14m-7-7h14M250 60v10m-5-5h10M420 150v14m-7-7h14M560 70v10m-5-5h10M640 210v14m-7-7h14M890 90v14m-7-7h14M950 260v10m-5-5h10M40 300v10m-5-5h10" /></svg>
        <PullLamp on={night} onToggle={() => setNight((value) => !value)} />
        <div className="wrap sky-copy">
          <h1>{tr('Des outils digitaux qui font gagner du temps à votre entreprise.', 'Digital tools that save your business time.', 'Herramientas digitales que ahorran tiempo a tu empresa.')}</h1>
          <p>{tr('Agents IA, sites web et applications mobiles, conçus sur mesure pour les PME et les indépendants.', 'AI agents, websites and mobile apps, custom-built for small businesses and independents.', 'Agentes de IA, sitios web y aplicaciones móviles a medida para pymes e independientes.')}</p>
          <div className="actions">
            <Link to="/reserver-un-appel" className="btn">{tr('Réserver un appel de 30 min', 'Book a 30-min call', 'Reservar una llamada de 30 min')}</Link>
            <Link to="/expertise" className="text-link">{tr('Voir les services', 'See the services', 'Ver los servicios')}</Link>
          </div>
        </div>
        <CloudBank />
      </section>

      <Tasks tr={tr} />

      <section className="three">
        <p className="wrap">
          {tr('Nous faisons trois choses :', 'We do three things:', 'Hacemos tres cosas:')}{' '}
          <Link to="/expertise#ai">{tr('des agents IA', 'AI agents', 'agentes de IA')}</Link>{tr(' qui prennent en charge les tâches répétitives, ', ' that take on repetitive work, ', ' que se encargan de las tareas repetitivas, ')}
          <Link to="/expertise#web">{tr('des sites web', 'websites', 'sitios web')}</Link>{tr(' qui amènent des clients, et ', ' that bring in customers, and ', ' que atraen clientes y ')}
          <Link to="/expertise#mobile">{tr('des applications mobiles', 'mobile apps', 'aplicaciones móviles')}</Link>{tr(' que vos équipes ont envie d’utiliser.', ' your team will want to use.', ' que tu equipo querrá usar.')}
        </p>
      </section>

      <section id="methode" className="method wrap">
        <h2>{tr('Comment on travaille', 'How we work', 'Cómo trabajamos')}</h2>
        <ol>
          {steps.map(([title, text], index) => <li key={title}><StepBulb level={index + 1} /><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
        <p className="method-note">{tr('Vous gardez le même interlocuteur du début à la fin, et le code vous appartient.', 'You keep the same contact from start to finish, and you own the code.', 'Mantienes el mismo interlocutor de principio a fin y el código es tuyo.')}</p>
      </section>

      <section id="kodelume" className="split">
        <div>
          <h2>{tr('Un studio indépendant à Paris', 'An independent studio in Paris', 'Un estudio independiente en París')}</h2>
          <p>{tr('Kodelume travaille avec des PME et des indépendants, du premier échange à la mise en ligne. Ensuite, nous aidons vos équipes à prendre l’outil en main.', 'Kodelume works with small businesses and independents, from the first call to launch. After that, we help your team get comfortable with the tool.', 'Kodelume trabaja con pymes e independientes, desde la primera llamada hasta el lanzamiento. Después, ayudamos a tu equipo a dominar la herramienta.')}</p>
        </div>
        <div className="split-yellow">
          <h2>{tr('Vous avez déjà une équipe technique ?', 'Already have a technical team?', '¿Ya tienes un equipo técnico?')}</h2>
          <p>{tr('Kodelume peut aussi la renforcer en mission freelance : développement, IA générative et DevOps.', 'Kodelume can also join it on a freelance basis: development, generative AI and DevOps.', 'Kodelume también puede reforzarlo como freelance: desarrollo, IA generativa y DevOps.')}</p>
          <Link to="/missions-freelance" className="btn">{tr('Voir les missions freelance', 'See freelance work', 'Ver las misiones freelance')}</Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
