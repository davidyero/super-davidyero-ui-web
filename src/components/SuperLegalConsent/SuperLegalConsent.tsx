import type { ReactElement } from 'react';
import { SuperCheckbox } from '../SuperCheckbox/SuperCheckbox';
import { DocLink, Group, SrOnly } from './SuperLegalConsent.styles';
import { SUPER_LEGAL_CONSENT_TEXTS } from './SuperLegalConsent.texts';
import type { SuperLegalConsentProps } from './SuperLegalConsent.types';

/** true cuando las dos casillas están marcadas: la condición para dejar enviar el registro. */
export const isLegalConsentComplete = (termsAccepted: boolean, privacyAccepted: boolean): boolean =>
  termsAccepted && privacyAccepted;

/** Términos y privacidad en dos casillas separadas y obligatorias, cada una con su enlace. */
export const SuperLegalConsent = ({
  termsUrl,
  privacyUrl,
  termsAccepted,
  privacyAccepted,
  onTermsChange,
  onPrivacyChange,
  showErrors = false,
  disabled = false,
  locale = 'es',
  labels,
  className,
}: SuperLegalConsentProps): ReactElement => {
  const t = { ...SUPER_LEGAL_CONSENT_TEXTS[locale], ...labels };
  const link = (href: string, text: string): ReactElement => (
    <DocLink href={href} target="_blank" rel="noopener noreferrer">
      {text}
      <SrOnly> {t.opensInNewTab}</SrOnly>
    </DocLink>
  );
  return (
    <Group className={className}>
      <SuperCheckbox
        checked={termsAccepted}
        onChange={onTermsChange}
        disabled={disabled}
        error={showErrors && !termsAccepted ? t.termsRequired : undefined}
        label={
          <>
            {t.termsPrefix} {link(termsUrl, t.termsLink)}
          </>
        }
      />
      <SuperCheckbox
        checked={privacyAccepted}
        onChange={onPrivacyChange}
        disabled={disabled}
        error={showErrors && !privacyAccepted ? t.privacyRequired : undefined}
        label={
          <>
            {t.privacyPrefix} {link(privacyUrl, t.privacyLink)}
          </>
        }
      />
    </Group>
  );
};

export { SUPER_LEGAL_CONSENT_TEXTS } from './SuperLegalConsent.texts';
export type { SuperLegalConsentLabels, SuperLegalConsentProps } from './SuperLegalConsent.types';
