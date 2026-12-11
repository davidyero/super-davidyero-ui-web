import type { SuperLocale } from '../SuperLocaleThemeSwitch/SuperLocaleThemeSwitch.types';

/** Textos de las dos casillas. Por defecto salen de `SUPER_LEGAL_CONSENT_TEXTS`. */
export interface SuperLegalConsentLabels {
  /** Antes del enlace de términos («Acepto los»). */
  termsPrefix: string;
  /** Texto del enlace de términos («Términos y condiciones»). */
  termsLink: string;
  /** Antes del enlace de privacidad («Acepto la»). */
  privacyPrefix: string;
  /** Texto del enlace de privacidad («Política de privacidad»). */
  privacyLink: string;
  /** Error si se intenta enviar sin marcar los términos. */
  termsRequired: string;
  /** Error si se intenta enviar sin marcar la privacidad. */
  privacyRequired: string;
  /** Aviso para lectores de pantalla en los enlaces: se abren en otra pestaña. */
  opensInNewTab: string;
}

/**
 * Consentimiento del registro: términos y privacidad en DOS casillas separadas, las dos
 * obligatorias (regla L-ACE de auditar-legal). Cada una enlaza a su documento. Al enviar,
 * la app manda `acceptedTerms` y `acceptedPrivacy` al backend (`src/shared/legal`).
 */
export interface SuperLegalConsentProps {
  termsUrl: string;
  privacyUrl: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
  onTermsChange: (accepted: boolean) => void;
  onPrivacyChange: (accepted: boolean) => void;
  /**
   * Muestra el error bajo cada casilla sin marcar. La app lo activa al intentar enviar
   * (no antes: no se regaña a quien aún no ha llegado al final del formulario).
   */
  showErrors?: boolean;
  disabled?: boolean;
  /** Idioma de los textos por defecto. Por defecto, español. */
  locale?: SuperLocale;
  labels?: Partial<SuperLegalConsentLabels>;
  className?: string;
}
