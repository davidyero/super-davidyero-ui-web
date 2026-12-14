import { visuallyHidden } from './chunk-UTEPSTUO.js';
import { SuperCheckbox } from './chunk-DEM4WYUM.js';
import './chunk-JPT5JHXL.js';
import './chunk-SKMZOO4D.js';
import { space, focusVisible } from './chunk-ZRRY5OAR.js';
import './chunk-KETZYNAG.js';
import { v } from './chunk-VQ2WXUA7.js';
import './chunk-X7SCOXRS.js';
import styled from '@emotion/styled';
import { jsxs, jsx, Fragment } from '@emotion/react/jsx-runtime';

var Group = styled.div({
  display: "flex",
  flexDirection: "column",
  gap: space.sm
});
var DocLink = styled.a({
  color: v.primary,
  textDecoration: "underline",
  textUnderlineOffset: "2px",
  borderRadius: "2px",
  "&:focus-visible": focusVisible
});
var SrOnly = styled.span(visuallyHidden);

// src/components/SuperLegalConsent/SuperLegalConsent.texts.ts
var SUPER_LEGAL_CONSENT_TEXTS = {
  es: {
    termsPrefix: "Acepto los",
    termsLink: "T\xE9rminos y condiciones",
    privacyPrefix: "Acepto la",
    privacyLink: "Pol\xEDtica de privacidad",
    termsRequired: "Para crear la cuenta tienes que aceptar los t\xE9rminos.",
    privacyRequired: "Para crear la cuenta tienes que aceptar la pol\xEDtica de privacidad.",
    opensInNewTab: "(se abre en otra pesta\xF1a)"
  },
  en: {
    termsPrefix: "I accept the",
    termsLink: "Terms and conditions",
    privacyPrefix: "I accept the",
    privacyLink: "Privacy policy",
    termsRequired: "You need to accept the terms to create your account.",
    privacyRequired: "You need to accept the privacy policy to create your account.",
    opensInNewTab: "(opens in a new tab)"
  }
};
var isLegalConsentComplete = (termsAccepted, privacyAccepted) => termsAccepted && privacyAccepted;
var SuperLegalConsent = ({
  termsUrl,
  privacyUrl,
  termsAccepted,
  privacyAccepted,
  onTermsChange,
  onPrivacyChange,
  showErrors = false,
  disabled = false,
  locale = "es",
  labels,
  className
}) => {
  const t = { ...SUPER_LEGAL_CONSENT_TEXTS[locale], ...labels };
  const link = (href, text) => /* @__PURE__ */ jsxs(DocLink, { href, target: "_blank", rel: "noopener noreferrer", children: [
    text,
    /* @__PURE__ */ jsxs(SrOnly, { children: [
      " ",
      t.opensInNewTab
    ] })
  ] });
  return /* @__PURE__ */ jsxs(Group, { className, children: [
    /* @__PURE__ */ jsx(
      SuperCheckbox,
      {
        checked: termsAccepted,
        onChange: onTermsChange,
        disabled,
        error: showErrors && !termsAccepted ? t.termsRequired : void 0,
        label: /* @__PURE__ */ jsxs(Fragment, { children: [
          t.termsPrefix,
          " ",
          link(termsUrl, t.termsLink)
        ] })
      }
    ),
    /* @__PURE__ */ jsx(
      SuperCheckbox,
      {
        checked: privacyAccepted,
        onChange: onPrivacyChange,
        disabled,
        error: showErrors && !privacyAccepted ? t.privacyRequired : void 0,
        label: /* @__PURE__ */ jsxs(Fragment, { children: [
          t.privacyPrefix,
          " ",
          link(privacyUrl, t.privacyLink)
        ] })
      }
    )
  ] });
};

export { SUPER_LEGAL_CONSENT_TEXTS, SuperLegalConsent, isLegalConsentComplete };
