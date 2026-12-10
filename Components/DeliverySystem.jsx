import React, { useEffect, useState } from 'react';
import { useLanguage } from './language-state';

const getSteps = (tr) => [
  {
    number: '01',
    title: tr('Cadrer', 'Scope', 'Definir'),
    description: tr('Objectifs, usages, contraintes et métrique de succès.', 'Goals, use cases, constraints and success metrics.', 'Objetivos, usos, limitaciones y métricas de éxito.'),
    deliverables: tr('Atelier de cadrage, périmètre chiffré', 'Scoping workshop, costed scope', 'Taller de definición, alcance presupuestado'),
    output: tr('Brief priorisé', 'Prioritised brief', 'Brief priorizado'),
    icon: (
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="17" />
        <circle cx="28" cy="28" r="6" />
        <path d="M28 4v10M28 42v10M4 28h10M42 28h10" />
      </svg>
    ),
  },
  {
    number: '02',
    title: tr('Concevoir', 'Design', 'Diseñar'),
    description: tr('Architecture, parcours et prototype testable avant le code.', 'Architecture, journeys and a testable prototype before code.', 'Arquitectura, recorridos y un prototipo comprobable antes del código.'),
    deliverables: tr('Maquettes cliquables, choix techniques', 'Clickable mock-ups, tech choices', 'Maquetas interactivas, decisiones técnicas'),
    output: tr('Prototype validé', 'Validated prototype', 'Prototipo validado'),
    icon: (
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <rect x="7" y="10" width="42" height="33" rx="2" />
        <path d="M7 18h42M15 14h1M21 14h1M14 25h12v11H14zM31 25h11M31 31h11M31 36h7" />
      </svg>
    ),
  },
  {
    number: '03',
    title: tr('Construire', 'Build', 'Construir'),
    description: tr('Cycles courts, code maintenable et démonstrations régulières.', 'Short cycles, maintainable code and regular demos.', 'Ciclos cortos, código mantenible y demostraciones periódicas.'),
    deliverables: tr('Démo à chaque cycle, accès au code', 'Demo every cycle, code access', 'Demo en cada ciclo, acceso al código'),
    output: tr('Version testable', 'Testable release', 'Versión comprobable'),
    icon: (
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <rect x="5" y="9" width="46" height="38" rx="2" />
        <path d="M5 18h46M15 29l6-5M15 29l6 5M41 29l-6-5M41 29l-6 5M31 23l-6 13" />
      </svg>
    ),
  },
  {
    number: '04',
    title: tr('Déployer', 'Deploy', 'Desplegar'),
    description: tr('Mise en production, observabilité et amélioration continue.', 'Production launch, observability and continuous improvement.', 'Producción, observabilidad y mejora continua.'),
    deliverables: tr('Mise en ligne, suivi, documentation', 'Launch, monitoring, documentation', 'Lanzamiento, seguimiento, documentación'),
    output: tr('Produit observé', 'Observable product', 'Producto observable'),
    icon: (
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <path d="M8 43h40M12 38l9-10 8 5 14-18" />
        <circle cx="12" cy="38" r="2" /><circle cx="21" cy="28" r="2" /><circle cx="29" cy="33" r="2" /><circle cx="43" cy="15" r="2" />
      </svg>
    ),
  },
];

function DeliverySystem() {
  const { translate: tr } = useLanguage();
  const steps = getSteps(tr);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduceMotion) return undefined;
    const id = window.setInterval(() => setActive((current) => (current + 1) % steps.length), 3800);
    return () => window.clearInterval(id);
  }, [paused, steps.length]);

  const progress = (active / (steps.length - 1)) * 100;

  return (
    <div
      className="ds"
      aria-label={tr('Processus de réalisation KODELUME en quatre étapes', 'KODELUME four-stage delivery process', 'Proceso KODELUME en cuatro etapas')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="ds__head">
        <span className="ds__eyebrow">KODELUME / DELIVERY SYSTEM</span>
        <strong>{tr('Du besoin au produit mesurable', 'From need to measurable product', 'De la necesidad al producto medible')}</strong>
      </div>

      <div className="ds__rail" aria-hidden="true"><span style={{ '--ds-progress': `${progress}%` }} /></div>

      <ol className="ds__steps">
        {steps.map((step, index) => {
          const state = index === active ? 'is-active' : index < active ? 'is-done' : '';
          return (
            <li key={step.number} className={`ds__step ${state}`}>
              <button type="button" className="ds__trigger" onClick={() => setActive(index)} onMouseEnter={() => setActive(index)} aria-current={index === active ? 'step' : undefined}>
                <span className="ds__node"><span>{step.number}</span></span>
                <span className="ds__icon">{step.icon}</span>
                <span className="ds__title">{step.title}</span>
                <span className="ds__desc">{step.description}</span>
                <span className="ds__deliverables">{step.deliverables}</span>
                <span className="ds__output"><small>{tr('Livrable', 'Deliverable', 'Entregable')}</small>{step.output}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <ul className="ds__promises">
        {[
          tr('Un interlocuteur unique, du cadrage à la mise en ligne', 'One point of contact, from scoping to launch', 'Un solo interlocutor, de la definición al lanzamiento'),
          tr('Vous validez chaque étape avant la suivante', 'You approve each stage before the next', 'Validas cada etapa antes de la siguiente'),
          tr('Le code et les accès vous appartiennent', 'You own the code and the accounts', 'El código y los accesos son tuyos'),
        ].map((item) => (
          <li key={item}><i aria-hidden="true" />{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default DeliverySystem;
