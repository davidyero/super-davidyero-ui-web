import type { SuperLocale } from '../SuperLocaleThemeSwitch/SuperLocaleThemeSwitch.types';
import type { SuperLegalConsentLabels } from './SuperLegalConsent.types';

/** Textos por defecto, iguales en todas las webs. Se cambian aquí, en un solo sitio. */
export const SUPER_LEGAL_CONSENT_TEXTS = {
  es: {
    termsPrefix: 'Acepto los',
    termsLink: 'Términos y condiciones',
    privacyPrefix: 'Acepto la',
    privacyLink: 'Política de privacidad',
    termsRequired: 'Para crear la cuenta tienes que aceptar los términos.',
    privacyRequired: 'Para crear la cuenta tienes que aceptar la política de privacidad.',
    opensInNewTab: '(se abre en otra pestaña)',
  },
  en: {
    termsPrefix: 'I accept the',
    termsLink: 'Terms and conditions',
    privacyPrefix: 'I accept the',
    privacyLink: 'Privacy policy',
    termsRequired: 'You need to accept the terms to create your account.',
    privacyRequired: 'You need to accept the privacy policy to create your account.',
    opensInNewTab: '(opens in a new tab)',
  },
} as const satisfies Record<SuperLocale, SuperLegalConsentLabels>;
