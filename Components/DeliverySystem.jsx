import React, { useEffect, useState } from 'react';
import { useLanguage } from './language-state';

const getSteps = (tr) => [
  {
    number: '01',
    title: tr('Cadrer', 'Scope', 'Definir'),
    description: tr('Objectifs, usages, contraintes et métrique de succès.', 'Goals, use cases, constraints and success metrics.', 'Objetivos, usos, limitaciones y métricas de éxito.'),
    deliverables: tr('Atelier de cadrage, périmètre chiffré', 'Scoping workshop, costed scope', 'Taller de definición, alcance presupuestado'),
    output: tr('Brief priorisé', 'Prioritised brief', 'Brief priorizado'),
  },
  {
    number: '02',
    title: tr('Concevoir', 'Design', 'Diseñar'),
    description: tr('Architecture, parcours et prototype testable avant le code.', 'Architecture, journeys and a testable prototype before code.', 'Arquitectura, recorridos y un prototipo comprobable antes del código.'),
    deliverables: tr('Maquettes cliquables, choix techniques', 'Clickable mock-ups, tech choices', 'Maquetas interactivas, decisiones técnicas'),
    output: tr('Prototype validé', 'Validated prototype', 'Prototipo validado'),
  },
  {
    number: '03',
    title: tr('Construire', 'Build', 'Construir'),
    description: tr('Cycles courts, code maintenable et démonstrations régulières.', 'Short cycles, maintainable code and regular demos.', 'Ciclos cortos, código mantenible y demostraciones periódicas.'),
    deliverables: tr('Démo à chaque cycle, accès au code', 'Demo every cycle, code access', 'Demo en cada ciclo, acceso al código'),
    output: tr('Version testable', 'Testable release', 'Versión comprobable'),
  },
  {
    number: '04',
    title: tr('Déployer', 'Deploy', 'Desplegar'),
    description: tr('Mise en production, observabilité et amélioration continue.', 'Production launch, observability and continuous improvement.', 'Producción, observabilidad y mejora continua.'),
    deliverables: tr('Mise en ligne, suivi, documentation', 'Launch, monitoring, documentation', 'Lanzamiento, seguimiento, documentación'),
    output: tr('Produit observé', 'Observable product', 'Producto observable'),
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
    const id = window.setTimeout(() => setActive((current) => (current + 1) % steps.length), 4200);
    return () => window.clearTimeout(id);
  }, [active, paused, steps.length]);

  return (
    <div
      className="ed"
      aria-label={tr('Processus de réalisation KODELUME en quatre étapes', 'KODELUME four-stage delivery process', 'Proceso KODELUME en cuatro etapas')}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ol className="ed__list">
        {steps.map((step, index) => {
          const isActive = index === active;
          return (
            <li key={step.number} className={`ed__row ${isActive ? 'is-active' : ''}`}>
              <button
                type="button"
                className="ed__trigger"
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                aria-expanded={isActive}
              >
                <span className="ed__num">{step.number}</span>
                <span className="ed__title">{step.title}</span>
                <span className="ed__output">{step.output}</span>
              </button>
              <div className="ed__body" aria-hidden={!isActive}>
                <div className="ed__body-inner">
                  <p className="ed__desc">{step.description}</p>
                  <p className="ed__deliv"><span>{tr('Concrètement', 'In practice', 'En concreto')}</span>{step.deliverables}</p>
                </div>
              </div>
              <span className={`ed__timer ${isActive && !paused ? 'is-running' : ''}`} aria-hidden="true" />
            </li>
          );
        })}
      </ol>

      <ul className="ed__promises">
        {[
          tr('Un interlocuteur unique', 'One point of contact', 'Un solo interlocutor'),
          tr('Validation à chaque étape', 'Approval at every stage', 'Validación en cada etapa'),
          tr('Le code vous appartient', 'You own the code', 'El código es tuyo'),
        ].map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

export default DeliverySystem;
