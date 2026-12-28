import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Seo from './Seo';
import { trackTikTokEvent } from '../src/analytics/tiktok';
import { useLanguage } from './language-state';
import { CONTACT_EMAIL, SITE_URL } from './site';

const timeSlots = ['09:30', '11:00', '14:00', '16:30'];

function getAvailableDates(locale) {
  const dates = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  cursor.setDate(cursor.getDate() + 1);

  while (dates.length < 10) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      dates.push({
        iso: cursor.toISOString().slice(0, 10),
        weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(cursor).replace('.', ''),
        day: new Intl.DateTimeFormat(locale, { day: '2-digit' }).format(cursor),
        month: new Intl.DateTimeFormat(locale, { month: 'short' }).format(cursor).replace('.', ''),
        full: new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(cursor),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return dates;
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return <span id={id} role="alert" className="mt-2 block text-[11px] font-semibold text-[#b42318]">{message}</span>;
}

const NAME_RE = /^[\p{L}][\p{L}\p{M}'’ -]{1,79}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

function BookingPage() {
  const { language, translate: tr } = useLanguage();
  const { search } = useLocation();
  const locale = language === 'fr' ? 'fr-FR' : language === 'es' ? 'es-ES' : 'en-GB';
  const availableDates = useMemo(() => getAvailableDates(locale), [locale]);
  const [selectedDate, setSelectedDate] = useState(availableDates[0]);
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ Nom: '', email: '', Téléphone: '', Type: '', Projet: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setSelectedDate((current) => availableDates.find((date) => date.iso === current?.iso) || availableDates[0]);
  }, [availableDates]);

  const missionType = tr('Mission freelance', 'Freelance assignment', 'Misión freelance');
  const projectTypes = [
    tr('Agent IA / automatisation', 'AI agent / automation', 'Agente IA / automatización'),
    tr('Site ou plateforme web', 'Website or web platform', 'Sitio o plataforma web'),
    tr('Application mobile', 'Mobile app', 'Aplicación móvil'),
    missionType,
    tr('Je ne sais pas encore', 'Not sure yet', 'Aún no lo sé'),
  ];

  // Links from the freelance page arrive with the right request type selected.
  useEffect(() => {
    if (new URLSearchParams(search).get('type') === 'mission') setValues((current) => ({ ...current, Type: missionType }));
  }, [search, missionType]);

  const stepLabels = [tr('Contact', 'Contact', 'Contacto'), tr('Projet', 'Project', 'Proyecto'), tr('Créneau', 'Time', 'Horario')];

  const validate = (index) => {
    const next = {};
    if (index === 0) {
      if (!NAME_RE.test(values.Nom.trim())) next.Nom = tr('Indiquez un nom valide contenant au moins 2 lettres.', 'Enter a valid name with at least 2 letters.', 'Indica un nombre válido de al menos 2 letras.');
      if (!EMAIL_RE.test(values.email.trim())) next.email = tr('Saisissez une adresse e-mail valide, par exemple nom@entreprise.fr.', 'Enter a valid email address, for example name@company.com.', 'Introduce un correo válido, por ejemplo nombre@empresa.com.');
      const phone = values['Téléphone'].trim();
      if (phone) {
        const digits = phone.replace(/\D/g, '').length;
        if (!/^\+?[0-9 ().-]+$/.test(phone) || digits < 8 || digits > 15) next['Téléphone'] = tr('Utilisez un numéro valide de 8 à 15 chiffres.', 'Use a valid phone number with 8 to 15 digits.', 'Usa un número válido de 8 a 15 dígitos.');
      }
    }
    if (index === 1) {
      if (!values.Type) next.Type = tr('Choisissez le type de projet.', 'Pick a project type.', 'Elige el tipo de proyecto.');
      const length = values.Projet.trim().length;
      if (length < 20) next.Projet = tr('Ajoutez au moins 20 caractères pour donner un premier contexte.', 'Add at least 20 characters to provide some context.', 'Añade al menos 20 caracteres para dar contexto.');
      else if (length > 1500) next.Projet = tr('Le message ne peut pas dépasser 1 500 caractères.', 'The message cannot exceed 1,500 characters.', 'El mensaje no puede superar los 1.500 caracteres.');
    }
    return next;
  };

  const stepReady = (index) => Object.keys(validate(index)).length === 0;

  const update = (field) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const goNext = () => {
    const nextErrors = validate(step);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      document.querySelector(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setStep((current) => Math.min(current + 1, 2));
  };

  const goTo = (index) => {
    if (index < step || [...Array(index).keys()].every(stepReady)) setStep(index);
  };

  const handleSubmit = (event) => {
    for (const index of [0, 1]) {
      const stepErrors = validate(index);
      if (Object.keys(stepErrors).length > 0) {
        event.preventDefault();
        setErrors(stepErrors);
        setStep(index);
        return;
      }
    }
    trackTikTokEvent('Lead', { content_name: 'booking_request' });
  };

  const fieldProps = (field, errorId) => ({
    name: field,
    value: values[field],
    onChange: update(field),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? errorId : undefined,
    className: `bk-input ${errors[field] ? 'is-invalid' : ''}`,
  });

  const howItWorks = [
    [tr('Vous présentez le projet.', 'You present the project.', 'Presentas el proyecto.'), tr('Le besoin, les utilisateurs, ce qui bloque aujourd’hui.', 'The need, the users, what is blocking today.', 'La necesidad, los usuarios, lo que hoy bloquea.')],
    [tr('On cadre ensemble.', 'We scope it together.', 'Lo definimos juntos.'), tr('Les priorités, les contraintes et ce qu’il faut construire en premier.', 'Priorities, constraints and what to build first.', 'Prioridades, limitaciones y qué construir primero.')],
    [tr('Vous recevez une proposition.', 'You get a proposal.', 'Recibes una propuesta.'), tr('Un périmètre clair, un planning et un prix.', 'A clear scope, a timeline and a price.', 'Un alcance claro, un calendario y un precio.')],
    [tr('On construit.', 'We build.', 'Construimos.'), tr('Par étapes, avec une démo à chaque cycle.', 'In stages, with a demo every cycle.', 'Por etapas, con una demo en cada ciclo.')],
  ];

  const nextSteps = [
    [tr('Aujourd’hui', 'Today', 'Hoy'), tr('On fait le point', 'We take stock', 'Hacemos balance'), tr('Un appel de 30 minutes pour comprendre le projet et ce qui compte vraiment.', 'A 30-minute call to understand the project and what really matters.', 'Una llamada de 30 minutos para entender el proyecto y lo que importa.')],
    [tr('Après l’appel', 'After the call', 'Tras la llamada'), tr('Vous recevez une proposition', 'You get a proposal', 'Recibes una propuesta'), tr('Périmètre, étapes, délais et prix, par écrit.', 'Scope, stages, timeline and price, in writing.', 'Alcance, etapas, plazos y precio, por escrito.')],
    [tr('Si on y va', 'If we go ahead', 'Si seguimos'), tr('On démarre par le cadrage', 'We start with scoping', 'Empezamos por la definición'), tr('Premier livrable validé avec vous avant d’écrire le code.', 'First deliverable approved with you before any code is written.', 'Primer entregable validado contigo antes de escribir código.')],
  ];

  return (
    <div className="booking-page page-enter min-h-screen bg-[#faf9f5] text-[#081a33]">
      <Seo
        title={tr('Réserver un appel de 30 minutes — KODELUME', 'Book a 30-minute call — KODELUME', 'Reserva una llamada de 30 minutos — KODELUME')}
        description={tr('Choisissez un créneau de 30 minutes pour présenter votre projet web, mobile ou IA à KODELUME et clarifier la prochaine étape.', 'Choose a 30-minute slot to discuss your web, mobile or AI project with KODELUME.', 'Elige una cita de 30 minutos para presentar tu proyecto web, móvil o IA a KODELUME.')}
        path="/reserver-un-appel"
        robots="noindex,follow"
      />

      <div className="bk-frame mx-auto max-w-[1240px] pt-28 sm:pt-32">
        <div className="bk-panel grid lg:grid-cols-2">
          <aside className="bk-side min-w-0">
            <div className="bk-cell">
              <h1 className="font-heading text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-[3.4rem]">
                {tr('Venez avec une idée,', 'Bring an idea,', 'Ven con una idea,')}<br />
                <span className="kl-accent">{tr('repartez avec un plan.', 'leave with a plan.', 'llévate un plan.')}</span>
              </h1>
              <ul className="bk-bullets mt-7">
                <li>{tr('On regarde votre besoin et les outils qu’il touche.', 'We look at your need and the tools it touches.', 'Miramos tu necesidad y las herramientas implicadas.')}</li>
                <li>{tr('Vous savez ce qu’on construirait en premier, et pourquoi.', 'You hear what we would build first, and why.', 'Sabrás qué construiríamos primero y por qué.')}</li>
                <li>{tr('Une réponse franche, même si ce n’est pas nous.', 'A straight answer, even if it is not us.', 'Una respuesta franca, aunque no seamos nosotros.')}</li>
              </ul>
            </div>
            <div className="bk-cell">
              <p className="bk-kicker">{tr('Comment ça se passe', 'How it works', 'Cómo funciona')}</p>
              <ol className="bk-how mt-5">
                {howItWorks.map(([lead, text], index) => (
                  <li key={lead}><span>{String(index + 1).padStart(2, '0')}</span><p><b>{lead}</b> {text}</p></li>
                ))}
              </ol>
            </div>
            <div className="bk-cell bk-facts">
              <span>30 min</span><span>{tr('Visio', 'Video call', 'Videollamada')}</span><span>{tr('Gratuit', 'Free', 'Gratis')}</span><span>{tr('Sans engagement', 'No commitment', 'Sin compromiso')}</span>
            </div>
          </aside>

          <main className="bk-main min-w-0">
            <div className="bk-tabs" role="list">
              {stepLabels.map((label, index) => (
                <button key={label} type="button" role="listitem" onClick={() => goTo(index)} aria-current={step === index ? 'step' : undefined} className={`bk-tab ${index <= step ? 'is-done' : ''} ${index === step ? 'is-active' : ''}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span> {label}
                </button>
              ))}
            </div>

            <form action={`https://formsubmit.co/${CONTACT_EMAIL}`} method="POST" noValidate onSubmit={handleSubmit} className="bk-form">
              <input type="hidden" name="_subject" value="Nouvelle demande d’appel — KODELUME" />
              <input type="hidden" name="Date souhaitée" value={selectedDate.full} />
              <input type="hidden" name="Créneau souhaité" value={`${selectedTime} — Europe/Paris`} />
              <input type="hidden" name="_next" value={`${SITE_URL}/merci`} />
              <input type="text" name="_honey" className="hidden" tabIndex="-1" autoComplete="off" />

              <section hidden={step !== 0} className="bk-step">
                <h2 className="bk-q">{tr('Où peut-on vous répondre ?', 'Where can we reach you?', '¿Dónde podemos responderte?')}</h2>
                <label className="bk-label">{tr('Nom complet', 'Full name', 'Nombre completo')} *
                  <input type="text" autoComplete="name" maxLength="80" {...fieldProps('Nom', 'name-error')} />
                  <FieldError id="name-error" message={errors.Nom} />
                </label>
                <label className="bk-label">E-mail *
                  <input type="email" inputMode="email" autoComplete="email" maxLength="254" {...fieldProps('email', 'email-error')} />
                  <FieldError id="email-error" message={errors.email} />
                </label>
                <label className="bk-label">{tr('Téléphone', 'Phone', 'Teléfono')} <i>({tr('facultatif', 'optional', 'opcional')})</i>
                  <input type="tel" inputMode="tel" autoComplete="tel" maxLength="24" placeholder="+33 6 12 34 56 78" {...fieldProps('Téléphone', 'phone-error')} />
                  <FieldError id="phone-error" message={errors['Téléphone']} />
                </label>
                <p className="bk-note">{tr('La confirmation du créneau arrive ici. 30 minutes, gratuit.', 'Your slot confirmation is sent here. 30 minutes, free.', 'La confirmación llega aquí. 30 minutos, gratis.')}</p>
              </section>

              <section hidden={step !== 1} className="bk-step">
                <h2 className="bk-q">{tr('Sur quoi travaille-t-on ?', 'What are we working on?', '¿En qué trabajamos?')}</h2>
                <fieldset className="mb-6">
                  <legend className="bk-label">{tr('Votre demande', 'Your request', 'Tu solicitud')} *</legend>
                  <div className="bk-choices">
                    {projectTypes.map((type) => (
                      <label key={type} className={`bk-choice ${values.Type === type ? 'is-selected' : ''}`}>
                        <input type="radio" name="Type" value={type} checked={values.Type === type} onChange={update('Type')} className="sr-only" />
                        {type}
                      </label>
                    ))}
                  </div>
                  <FieldError id="type-error" message={errors.Type} />
                </fieldset>
                <label className="bk-label">{tr('Quelques mots sur le projet', 'A few words about the project', 'Unas palabras sobre el proyecto')} *
                  <textarea rows="5" maxLength="1500" placeholder={tr('Ce que vous voulez construire, pour qui, et ce qui bloque aujourd’hui.', 'What you want to build, for whom, and what is blocking today.', 'Qué quieres construir, para quién y qué bloquea hoy.')} {...fieldProps('Projet', 'project-error')} />
                  <span className="bk-count">{values.Projet.trim().length} / 1500</span>
                  <FieldError id="project-error" message={errors.Projet} />
                </label>
              </section>

              <section hidden={step !== 2} className="bk-step">
                <h2 className="bk-q">{tr('Quand êtes-vous disponible ?', 'When are you available?', '¿Cuándo estás disponible?')}</h2>
                <p className="bk-label">{tr('Date', 'Date', 'Fecha')}</p>
                <div className="bk-dates">
                  {availableDates.map((date) => {
                    const selected = selectedDate.iso === date.iso;
                    return (
                      <button key={date.iso} type="button" aria-pressed={selected} onClick={() => setSelectedDate(date)} className={`bk-date ${selected ? 'is-selected' : ''}`}>
                        <small>{date.weekday}</small><b>{date.day}</b><small>{date.month}</small>
                      </button>
                    );
                  })}
                </div>
                <p className="bk-label mt-6">{tr('Heure', 'Time', 'Hora')} <i>(Europe/Paris)</i></p>
                <div className="bk-times">
                  {timeSlots.map((time) => (
                    <button key={time} type="button" aria-pressed={selectedTime === time} onClick={() => setSelectedTime(time)} className={`bk-time ${selectedTime === time ? 'is-selected' : ''}`}>{time}</button>
                  ))}
                </div>
                <p className="bk-summary"><span>{tr('Votre demande', 'Your request', 'Tu solicitud')}</span>{selectedDate.full} · {selectedTime}</p>
              </section>

              <div className="bk-actions">
                {step > 0 ? (
                  <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className="bk-back">← {tr('Retour', 'Back', 'Atrás')}</button>
                ) : <span />}
                {step < 2 ? (
                  <button key="next" type="button" onClick={goNext} className={`bk-cta ${stepReady(step) ? '' : 'is-idle'}`}>
                    {tr('Continuer', 'Continue', 'Continuar')} <ArrowIcon />
                  </button>
                ) : (
                  <button key="submit" type="submit" className="bk-cta">
                    {tr('Envoyer la demande', 'Send request', 'Enviar solicitud')} <ArrowIcon />
                  </button>
                )}
              </div>
              {step === 2 && <p className="bk-note mt-4 text-right">{tr('Le créneau est confirmé par e-mail.', 'The slot is confirmed by email.', 'La cita se confirma por correo.')}</p>}
            </form>
          </main>
        </div>

        <section className="bk-next">
          <p className="bk-kicker bk-kicker--dark">{tr('Et ensuite', 'What happens next', 'Y después')}</p>
          <h2 className="mt-5 max-w-3xl font-heading text-[2.2rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl">
            {tr('Un appel, une proposition,', 'One call, one proposal,', 'Una llamada, una propuesta,')} <span className="kl-accent !text-[#f4be32]">{tr('puis on construit.', 'then we build.', 'y construimos.')}</span>
          </h2>
          <ol className="bk-timeline">
            {nextSteps.map(([when, title, text], index) => (
              <li key={title}>
                <i>{['i.', 'ii.', 'iii.'][index]}</i>
                <small>{when}</small>
                <b>{title}</b>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}

export default BookingPage;
