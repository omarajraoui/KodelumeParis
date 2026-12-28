import React from 'react';
import Seo from './Seo';
import { useLanguage } from './language-state';
import { CONTACT_EMAIL } from './site';

const missingContact = '[À COMPLÉTER : adresse professionnelle et numéro de téléphone]';
const missingHost = '[À COMPLÉTER : nom, adresse et coordonnées de l’hébergeur de production]';

function LegalLayout({ title, introduction, children }) {
  return <div className="wrap legal"><header><h1>{title}</h1><p>{introduction}</p></header>{children}</div>;
}

function LegalSection({ title, children }) {
  return <section><h2>{title}</h2><div>{children}</div></section>;
}

export function LegalNoticePage() {
  const { translate: tr } = useLanguage();
  return (
    <>
      <Seo title={tr('Mentions légales — KODELUME', 'Legal notice — KODELUME', 'Aviso legal — KODELUME')} description={tr('Informations légales relatives au site KODELUME.', 'Legal information for the KODELUME website.', 'Información legal del sitio web KODELUME.')} path="/mentions-legales" robots="noindex,follow" />
      <LegalLayout title={tr('Mentions légales.', 'Legal notice.', 'Aviso legal.')} introduction={tr('Les informations relatives à l’édition, à la publication et à l’utilisation du site KODELUME.', 'Information about the publication and use of the KODELUME website.', 'Información sobre la edición y el uso del sitio web KODELUME.')}>
        <LegalSection title={tr('Éditeur du site', 'Website publisher', 'Editor del sitio')}><p><strong>Omar Ajraoui EI</strong> — {tr('entrepreneur individuel (micro-entreprise), exerçant sous le nom commercial Kodelume.', 'sole trader (French micro-entreprise), trading as Kodelume.', 'empresario individual (micro-entreprise francesa), con el nombre comercial Kodelume.')}</p><p>SIREN 105 418 057 · SIRET 105 418 057 00011 · APE 6202A</p><p>{tr('TVA non applicable, art. 293 B du CGI.', 'VAT not applicable, article 293 B of the French Tax Code.', 'IVA no aplicable, art. 293 B del Código General de Impuestos francés.')}</p><p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p><p className="legal-missing">{missingContact}</p></LegalSection>
        <LegalSection title={tr('Responsable de publication', 'Publication director', 'Responsable de publicación')}><p>{tr('Omar Ajraoui, éditeur du site.', 'Omar Ajraoui, publisher of this website.', 'Omar Ajraoui, editor del sitio.')}</p></LegalSection>
        <LegalSection title={tr('Hébergement', 'Hosting', 'Alojamiento')}><p className="legal-missing">{missingHost}</p></LegalSection>
        <LegalSection title={tr('Propriété intellectuelle', 'Intellectual property', 'Propiedad intelectual')}><p>{tr('Les textes, éléments graphiques, interfaces, marques et contenus présentés sur ce site sont protégés. Toute reproduction ou adaptation non autorisée est interdite.', 'Texts, graphics, interfaces, trademarks and content on this website are protected. Unauthorised reproduction or adaptation is prohibited.', 'Los textos, gráficos, interfaces, marcas y contenidos están protegidos. Queda prohibida su reproducción o adaptación no autorizada.')}</p></LegalSection>
        <LegalSection title={tr('Responsabilité', 'Liability', 'Responsabilidad')}><p>{tr('KODELUME veille à l’exactitude des informations publiées mais ne garantit pas l’absence permanente d’erreurs ou d’interruptions. Les liens externes relèvent de la responsabilité de leurs éditeurs.', 'KODELUME takes care over published information but cannot guarantee the permanent absence of errors or interruptions. External websites remain under their publishers’ responsibility.', 'KODELUME cuida la información publicada, pero no garantiza la ausencia permanente de errores o interrupciones. Los sitios externos son responsabilidad de sus editores.')}</p></LegalSection>
        <LegalSection title={tr('Contact', 'Contact', 'Contacto')}><p>{tr('Pour toute question relative au site ou à son contenu :', 'For questions about this website or its content:', 'Para cualquier consulta sobre este sitio o su contenido:')} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p></LegalSection>
      </LegalLayout>
    </>
  );
}

export function PrivacyPage() {
  const { translate: tr } = useLanguage();
  return (
    <>
      <Seo title={tr('Politique de confidentialité — KODELUME', 'Privacy policy — KODELUME', 'Política de privacidad — KODELUME')} description={tr('Données, traceurs et droits des visiteurs du site KODELUME.', 'Data, tracking and visitor rights on the KODELUME website.', 'Datos, seguimiento y derechos de los visitantes de KODELUME.')} path="/politique-confidentialite" />
      <LegalLayout title={tr('Vos données, sans zone grise.', 'Your data, clearly explained.', 'Tus datos, sin zonas grises.')} introduction={tr('Cette page décrit uniquement les traitements effectivement présents dans le site actuel.', 'This page describes only the processing present in the current website.', 'Esta página describe únicamente los tratamientos presentes en el sitio actual.')}>
        <LegalSection title={tr('Données collectées', 'Data collected', 'Datos recopilados')}><p>{tr('Le formulaire de réservation peut recueillir votre nom, adresse e-mail, téléphone facultatif, description du projet, date et créneau souhaités.', 'The booking form may collect your name, email address, optional phone number, project description, requested date and time.', 'El formulario de reserva puede recopilar nombre, correo, teléfono opcional, descripción del proyecto, fecha y hora solicitadas.')}</p></LegalSection>
        <LegalSection title={tr('Finalités', 'Purposes', 'Finalidades')}><p>{tr('Ces informations servent uniquement à répondre à votre demande, préparer l’échange et assurer le suivi de la relation commerciale.', 'This information is used only to answer your request, prepare the call and follow up the business relationship.', 'Esta información se usa únicamente para responder, preparar la llamada y realizar el seguimiento comercial.')}</p></LegalSection>
        <LegalSection title={tr('Services destinataires', 'Service providers', 'Proveedores')}><p>{tr('Les demandes sont transmises à KODELUME par FormSubmit. Les données nécessaires à cet envoi sont donc traitées par ce service tiers selon ses propres conditions.', 'Requests are transmitted to KODELUME through FormSubmit. Data required for delivery is therefore processed by this third-party service under its own terms.', 'Las solicitudes se envían a KODELUME mediante FormSubmit. Los datos necesarios son tratados por este tercero según sus propias condiciones.')}</p></LegalSection>
        <LegalSection title={tr('Mesure publicitaire TikTok', 'TikTok advertising measurement', 'Medición publicitaria de TikTok')}><p>{tr('Le pixel TikTok n’est chargé que si un identifiant de pixel est configuré et après votre consentement explicite. Vous pouvez refuser sans limiter la navigation.', 'The TikTok pixel loads only when a pixel identifier is configured and after your explicit consent. Refusal does not restrict browsing.', 'El píxel de TikTok solo se carga si está configurado y tras tu consentimiento explícito. Rechazarlo no limita la navegación.')}</p></LegalSection>
        <LegalSection title={tr('Stockage local', 'Local storage', 'Almacenamiento local')}><p>{tr('Le navigateur conserve votre langue préférée. Si le pixel TikTok est activé, il conserve également votre choix de consentement. Ces préférences ne sont pas utilisées pour créer un compte.', 'The browser stores your preferred language. If TikTok tracking is enabled, it also stores your consent choice. These preferences are not used to create an account.', 'El navegador guarda tu idioma y, si TikTok está habilitado, tu elección de consentimiento. No se usan para crear una cuenta.')}</p></LegalSection>
        <LegalSection title={tr('Conservation', 'Retention', 'Conservación')}><p>{tr('Les demandes sans suite sont supprimées au plus tard trois ans après notre dernier échange. Les données liées à un contrat sont conservées pendant les durées légales applicables.', 'Requests that do not lead to a project are deleted no later than three years after our last exchange. Contract data is kept for the applicable legal periods.', 'Las solicitudes sin continuidad se eliminan como máximo tres años después del último contacto. Los datos contractuales se conservan durante los plazos legales aplicables.')}</p></LegalSection>
        <LegalSection title={tr('Vos droits', 'Your rights', 'Tus derechos')}><p>{tr('Vous pouvez demander l’accès, la rectification ou l’effacement de vos données, ainsi que vous opposer à leur traitement, en écrivant à', 'You may request access, correction or deletion of your data, or object to its processing, by writing to', 'Puedes solicitar acceso, rectificación o supresión de tus datos, u oponerte a su tratamiento, escribiendo a')} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p><p>{tr('Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).', 'You may also lodge a complaint with the CNIL, the French data protection authority (cnil.fr).', 'También puedes presentar una reclamación ante la CNIL (cnil.fr).')}</p></LegalSection>
      </LegalLayout>
    </>
  );
}
