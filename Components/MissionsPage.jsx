import React from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import { useLanguage } from './language-state';

function MissionsPage() {
  const { translate: tr } = useLanguage();
  const areas = [
    [tr('Développement fullstack', 'Full-stack development', 'Desarrollo fullstack'), tr('Construire ou faire évoluer une application web ou mobile.', 'Build or extend a web or mobile application.', 'Crear o hacer evolucionar una aplicación web o móvil.'), 'React, Java, Python'],
    [tr('IA générative', 'Generative AI', 'IA generativa'), tr('Assistants reliés à une base documentaire et agents capables d’exécuter des tâches.', 'Assistants connected to a knowledge base, and agents that carry out tasks.', 'Asistentes conectados a una base documental y agentes que ejecutan tareas.'), 'RAG, LLM, agents'],
    ['DevOps', tr('Fiabiliser les livraisons et la mise en production sur le cloud.', 'Make releases and cloud deployments more reliable.', 'Hacer más fiables las entregas y el despliegue en la nube.'), 'CI/CD, Docker, cloud'],
    [tr('Accompagnement des équipes', 'Team enablement', 'Acompañamiento de equipos'), tr('Aider vos équipes à prendre en main les outils mis en place.', 'Help your teams adopt the tools that are put in place.', 'Ayudar a tus equipos a adoptar las herramientas implantadas.'), tr('Prise en main, documentation', 'Onboarding, documentation', 'Formación, documentación')],
  ];
  return (
    <div>
      <Seo title={tr('Missions freelance React, Java, Python, IA et DevOps | Kodelume', 'Freelance React, Java, Python, AI and DevOps | Kodelume', 'Freelance React, Java, Python, IA y DevOps | Kodelume')} description={tr('Kodelume renforce vos équipes techniques en mission freelance : développement fullstack, IA générative, CI/CD et Docker.', 'Kodelume supports your technical teams on freelance assignments: full-stack development, generative AI, CI/CD and Docker.', 'Kodelume refuerza tus equipos técnicos: desarrollo fullstack, IA generativa, CI/CD y Docker.')} path="/missions-freelance" />
      <section className="page-head is-yellow">
        <div className="wrap">
          <h1>{tr('Un renfort technique dans votre équipe', 'Extra technical hands in your team', 'Refuerzo técnico en tu equipo')}</h1>
          <p>{tr('Kodelume intervient directement avec vos équipes, pour un projet précis ou sur la durée.', 'Kodelume works directly with your teams, for a specific project or over time.', 'Kodelume trabaja directamente con tus equipos, para un proyecto concreto o a largo plazo.')}</p>
          <Link to="/reserver-un-appel?type=mission" className="btn">{tr('Proposer une mission', 'Propose an assignment', 'Proponer una misión')}</Link>
        </div>
      </section>
      <section className="wrap skills">
        <h2>{tr('Sur quoi nous intervenons', 'What we work on', 'En qué trabajamos')}</h2>
        <dl>
          {areas.map(([title, text, stack]) => <div key={title}><dt>{title}</dt><dd>{text}</dd><dd className="skills-stack">{stack}</dd></div>)}
        </dl>
      </section>
      <section className="wrap prose-block">
        <h2>{tr('Comment ça démarre', 'How it starts', 'Cómo empieza')}</h2>
        <p>{tr('Vous décrivez la mission : contexte, technologies, durée et mode de travail. Nous en parlons 30 minutes et, si le profil ne convient pas, nous vous le disons.', 'You describe the assignment: context, technologies, duration and working mode. We talk for 30 minutes and, if the fit is wrong, we say so.', 'Describes la misión: contexto, tecnologías, duración y modalidad. Hablamos 30 minutos y, si el perfil no encaja, te lo decimos.')}</p>
        <p>{tr('Si tout est bon, le périmètre, le tarif et la date de début sont fixés par écrit.', 'If it works for both sides, the scope, rate and start date are agreed in writing.', 'Si todo encaja, el alcance, la tarifa y la fecha de inicio se fijan por escrito.')}</p>
      </section>
    </div>
  );
}

export default MissionsPage;
