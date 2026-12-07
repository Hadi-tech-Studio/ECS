/**
 * Configurable Official ICAP ECS Application Form settings.
 *
 * To update the official application form link later, simply change
 * `OFFICIAL_ICAP_APPLICATION_FORM_URL` below (and in `public/apply-form.html`).
 * Set to `null` if registration is closed.
 */
export const OFFICIAL_ICAP_APPLICATION_FORM_URL: string | null =
  'https://student.icap.org.pk/my-profile/online-examination-form/';

export const ECS_APPLICATION_LANDING_PATH = 'apply-form.html';
export const ECS_LIVE_ORIGIN_BASE = 'https://hadi-tech-studio.github.io/ECS/';

export function buildApplicationShareMessage(formUrl: string): string {
  return [
    'ICAP ECS Registration/Application Form is now available!',
    '',
    'Students can access the official application form using the link below:',
    '',
    `[ ${formUrl} ]`,
    '',
    'Please read the official instructions and complete your application within the prescribed deadline.',
    '',
    'Shared by CA Journey.'
  ].join('\n');
}

export function getApplicationLandingUrl(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    const base = import.meta.env.BASE_URL.endsWith('/')
      ? import.meta.env.BASE_URL
      : `${import.meta.env.BASE_URL}/`;
    return `${window.location.origin}${base}${ECS_APPLICATION_LANDING_PATH}`;
  }
  return `${ECS_LIVE_ORIGIN_BASE}${ECS_APPLICATION_LANDING_PATH}`;
}
