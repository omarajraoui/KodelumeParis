import React, { useEffect, useMemo, useState } from 'react';
import Seo from './Seo';
import { trackTikTokEvent } from '../src/analytics/tiktok';
import { useLanguage } from './language-state';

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

function BookingPage() {
  const { language, translate: tr } = useLanguage();
  const locale = language === 'fr' ? 'fr-FR' : language === 'es' ? 'es-ES' : 'en-GB';
  const availableDates = useMemo(() => getAvailableDates(locale), [locale]);
  const [selectedDate, setSelectedDate] = useState(availableDates[0]);
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);
  const [errors, setErrors] = useState({});
  const [projectLength, setProjectLength] = useState(0);

  useEffect(() => {
    setSelectedDate((current) => availableDates.find((date) => date.iso === current?.iso) || availableDates[0]);
  }, [availableDates]);

  const clearError = (field) => {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('Nom') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('Téléphone') || '').trim();
    const project = String(data.get('Projet') || '').trim();
    const nextErrors = {};

    if (!/^[\p{L}][\p{L}\p{M}'’ -]{1,79}$/u.test(name)) {
      nextErrors.Nom = tr('Indiquez un nom valide contenant au moins 2 lettres.', 'Enter a valid name with at least 2 letters.', 'Indica un nombre válido de al menos 2 letras.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
      nextErrors.email = tr('Saisissez une adresse e-mail valide, par exemple nom@entreprise.fr.', 'Enter a valid email address, for example name@company.com.', 'Introduce un correo válido, por ejemplo nombre@empresa.com.');
    }
    if (phone) {
      const digitCount = phone.replace(/\D/g, '').length;
      if (!/^\+?[0-9 ().-]+$/.test(phone) || digitCount < 8 || digitCount > 15) {
        nextErrors['Téléphone'] = tr('Utilisez un numéro valide de 8 à 15 chiffres.', 'Use a valid phone number with 8 to 15 digits.', 'Usa un número válido de 8 a 15 dígitos.');
      }
    }
    if (project.length < 20) {
      nextErrors.Projet = tr('Ajoutez au moins 20 caractères pour donner un premier contexte.', 'Add at least 20 characters to provide some context.', 'Añade al menos 20 caracteres para dar contexto.');
    } else if (project.length > 1500) {
      nextErrors.Projet = tr('Le message ne peut pas dépasser 1 500 caractères.', 'The message cannot exceed 1,500 characters.', 'El mensaje no puede superar los 1.500 caracteres.');
    }

    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
      setErrors(nextErrors);
      const firstInvalidField = form.elements.namedItem(Object.keys(nextErrors)[0]);
      firstInvalidField?.focus();
      return;
    }

    trackTikTokEvent('Lead', { content_name: 'booking_request' });
  };

  const inputClass = (field) => `bk__input ${errors[field] ? 'is-invalid' : ''}`;

  return (
    <div className="booking-page page-enter min-h-screen bg-[#faf9f5] text-[#071a3b]">
      <Seo
        title={tr('Réserver un appel de 30 minutes — KODELUME', 'Book a 30-minute call — KODELUME', 'Reserva una llamada de 30 minutos — KODELUME')}
        description={tr('Choisissez un créneau de 30 minutes pour présenter votre projet web, mobile ou IA à KODELUME et clarifier la prochaine étape.', 'Choose a 30-minute slot to discuss your web, mobile or AI project with KODELUME.', 'Elige una cita de 30 minutos para presentar tu proyecto web, móvil o IA a KODELUME.')}
        path="/reserver-un-appel"
        robots="noindex,follow"
      />

      <div className="mx-auto grid max-w-[1380px] gap-14 px-5 pb-24 pt-32 sm:px-10 sm:pt-40 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-16">
        <aside className="min-w-0 lg:sticky lg:top-36 lg:self-start">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#8a6818]">{tr('Réserver un appel', 'Book a call', 'Reservar una llamada')}</p>
          <h1 className="mt-7 font-heading text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.05em] sm:text-7xl">
            {tr('Parlons de', "Let's talk about", 'Hablemos de')}<br />
            <span className="kl-accent">{tr('votre projet.', 'your project.', 'tu proyecto.')}</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-[#274363]/75 sm:text-lg sm:leading-8">
            {tr('Un échange simple et concret pour comprendre votre besoin, clarifier les priorités et identifier la meilleure prochaine étape.', 'A focused conversation to understand your needs, clarify priorities and identify the right next step.', 'Una conversación concreta para entender tus necesidades, aclarar prioridades e identificar el siguiente paso.')}
          </p>

          <ul className="bk__facts mt-9">
            <li>30 min</li>
            <li>{tr('Visio', 'Video call', 'Videollamada')}</li>
            <li>{tr('Sans engagement', 'No commitment', 'Sin compromiso')}</li>
          </ul>

          <div className="mt-12 border-t-2 border-[#071a3b] pt-6">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#274363]/60">{tr('Pendant l’appel', 'During the call', 'Durante la llamada')}</p>
            <ol className="bk__agenda mt-2">
              {[
                tr('Vous présentez votre projet et vos objectifs.', 'You walk me through your project and goals.', 'Presentas tu proyecto y tus objetivos.'),
                tr('On identifie les priorités et les contraintes.', 'We pin down priorities and constraints.', 'Identificamos prioridades y limitaciones.'),
                tr('Vous repartez avec une prochaine étape claire.', 'You leave with a clear next step.', 'Te llevas un siguiente paso claro.'),
              ].map((item, index) => (
                <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>
              ))}
            </ol>
          </div>
        </aside>

        <main className="min-w-0">
          <form action="https://formsubmit.co/omarajraoui4@gmail.com" method="POST" noValidate onSubmit={handleSubmit} className="bk">
            <input type="hidden" name="_subject" value="Nouvelle demande d’appel — KODELUME" />
            <input type="hidden" name="Date souhaitée" value={selectedDate.full} />
            <input type="hidden" name="Créneau souhaité" value={`${selectedTime} — Europe/Paris`} />
            <input type="text" name="_honey" className="hidden" tabIndex="-1" autoComplete="off" />

            <fieldset className="bk__step">
              <legend className="bk__legend"><span>01</span>{tr('Choisissez une date', 'Choose a date', 'Elige una fecha')}</legend>
              <div className="bk__dates">
                {availableDates.map((date) => {
                  const selected = selectedDate.iso === date.iso;
                  return (
                    <button key={date.iso} type="button" aria-pressed={selected} onClick={() => setSelectedDate(date)} className={`bk__date ${selected ? 'is-selected' : ''}`}>
                      <small>{date.weekday}</small>
                      <b>{date.day}</b>
                      <small>{date.month}</small>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="bk__step">
              <legend className="bk__legend"><span>02</span>{tr('Choisissez un créneau', 'Choose a time', 'Elige una hora')} <em>Europe/Paris</em></legend>
              <div className="bk__times">
                {timeSlots.map((time) => {
                  const selected = selectedTime === time;
                  return (
                    <button key={time} type="button" aria-pressed={selected} onClick={() => setSelectedTime(time)} className={`bk__time ${selected ? 'is-selected' : ''}`}>
                      {time}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="bk__step">
              <legend className="bk__legend"><span>03</span>{tr('Vos coordonnées', 'Your details', 'Tus datos')}</legend>
              <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                <label className="bk__label">
                  {tr('Nom', 'Name', 'Nombre')}
                  <input required name="Nom" type="text" autoComplete="name" minLength="2" maxLength="80" aria-invalid={Boolean(errors.Nom)} aria-describedby={errors.Nom ? 'name-error' : undefined} onChange={() => clearError('Nom')} className={inputClass('Nom')} />
                  <FieldError id="name-error" message={errors.Nom} />
                </label>
                <label className="bk__label">
                  E-mail
                  <input required name="email" type="email" inputMode="email" autoComplete="email" maxLength="254" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} onChange={() => clearError('email')} className={inputClass('email')} />
                  <FieldError id="email-error" message={errors.email} />
                </label>
                <label className="bk__label sm:col-span-2">
                  <span>{tr('Téléphone', 'Phone', 'Teléfono')} <i>({tr('facultatif', 'optional', 'opcional')})</i></span>
                  <input name="Téléphone" type="tel" inputMode="tel" autoComplete="tel" maxLength="24" aria-invalid={Boolean(errors['Téléphone'])} aria-describedby={errors['Téléphone'] ? 'phone-error' : undefined} onChange={() => clearError('Téléphone')} className={inputClass('Téléphone')} />
                  <FieldError id="phone-error" message={errors['Téléphone']} />
                </label>
                <label className="bk__label sm:col-span-2">
                  {tr('Quelques mots sur votre projet', 'A few words about your project', 'Cuéntanos brevemente tu proyecto')}
                  <textarea required name="Projet" rows="4" minLength="20" maxLength="1500" aria-invalid={Boolean(errors.Projet)} aria-describedby={errors.Projet ? 'project-hint project-error' : 'project-hint'} onChange={(event) => { setProjectLength(event.target.value.length); clearError('Projet'); }} className={`${inputClass('Projet')} resize-none`} />
                  <span id="project-hint" className="bk__hint">
                    <span>{tr('20 à 1 500 caractères', '20 to 1,500 characters', 'De 20 a 1.500 caracteres')}</span>
                    <span>{projectLength} / 1500</span>
                  </span>
                  <FieldError id="project-error" message={errors.Projet} />
                </label>
              </div>
            </fieldset>

            <div className="bk__submit">
              <p className="bk__summary">
                <span>{tr('Votre créneau', 'Your slot', 'Tu cita')}</span>
                {selectedDate.full} · {selectedTime}
              </p>
              <button type="submit" className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#081a33] px-7 py-4 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(8,26,51,0.16)] transition hover:-translate-y-0.5 hover:bg-[#f4be32] hover:text-[#081a33] sm:w-auto">
                {tr('Envoyer la demande', 'Send request', 'Enviar solicitud')} <ArrowIcon />
              </button>
              <p className="mt-4 text-xs leading-5 text-[#274363]/60">{tr('Le créneau est confirmé après réponse par e-mail.', 'The slot is confirmed by email reply.', 'La cita se confirma por correo.')}</p>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default BookingPage;
