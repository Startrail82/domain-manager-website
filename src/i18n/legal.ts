import type { Lang } from './ui';

// Sleutel (bestandsnaam) naar url-slug per taal. De app linkt naar deze adressen.
export const legalSlugs = {
  terms: { nl: 'voorwaarden', en: 'terms' },
  'registration-terms': { nl: 'voorwaarden-domeinregistratie', en: 'domain-registration-terms' },
  privacy: { nl: 'privacy', en: 'privacy' },
  cookies: { nl: 'cookies', en: 'cookies' },
} as const;
export type LegalKey = keyof typeof legalSlugs;
export const legalKeys = Object.keys(legalSlugs) as LegalKey[];

export const legalTitles: Record<LegalKey, Record<Lang, string>> = {
  terms: { nl: 'Algemene voorwaarden', en: 'General terms and conditions' },
  'registration-terms': { nl: 'Bijzondere voorwaarden domeinregistratie', en: 'Special terms for domain registration' },
  privacy: { nl: 'Privacyverklaring', en: 'Privacy statement' },
  cookies: { nl: 'Cookiebeleid', en: 'Cookie policy' },
};
