import { ReactElement } from 'react';
import { SuperLocale } from './SuperLocaleThemeSwitch.js';
import './SuperPrefToggle.types-BtDC1Jro.js';

/** Textos de las dos casillas. Por defecto salen de `SUPER_LEGAL_CONSENT_TEXTS`. */
interface SuperLegalConsentLabels {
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
interface SuperLegalConsentProps {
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

/** Textos por defecto, iguales en todas las webs. Se cambian aquí, en un solo sitio. */
declare const SUPER_LEGAL_CONSENT_TEXTS: {
    readonly es: {
        readonly termsPrefix: "Acepto los";
        readonly termsLink: "Términos y condiciones";
        readonly privacyPrefix: "Acepto la";
        readonly privacyLink: "Política de privacidad";
        readonly termsRequired: "Para crear la cuenta tienes que aceptar los términos.";
        readonly privacyRequired: "Para crear la cuenta tienes que aceptar la política de privacidad.";
        readonly opensInNewTab: "(se abre en otra pestaña)";
    };
    readonly en: {
        readonly termsPrefix: "I accept the";
        readonly termsLink: "Terms and conditions";
        readonly privacyPrefix: "I accept the";
        readonly privacyLink: "Privacy policy";
        readonly termsRequired: "You need to accept the terms to create your account.";
        readonly privacyRequired: "You need to accept the privacy policy to create your account.";
        readonly opensInNewTab: "(opens in a new tab)";
    };
};

/** true cuando las dos casillas están marcadas: la condición para dejar enviar el registro. */
declare const isLegalConsentComplete: (termsAccepted: boolean, privacyAccepted: boolean) => boolean;
/** Términos y privacidad en dos casillas separadas y obligatorias, cada una con su enlace. */
declare const SuperLegalConsent: ({ termsUrl, privacyUrl, termsAccepted, privacyAccepted, onTermsChange, onPrivacyChange, showErrors, disabled, locale, labels, className, }: SuperLegalConsentProps) => ReactElement;

export { SUPER_LEGAL_CONSENT_TEXTS, SuperLegalConsent, isLegalConsentComplete };
export type { SuperLegalConsentLabels, SuperLegalConsentProps };
