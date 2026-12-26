import { useSuperTheme } from './chunk-2OYI3VCV.js';
import { SuperTypography } from './chunk-SKMZOO4D.js';
import './chunk-ZRRY5OAR.js';
import { timing } from './chunk-KETZYNAG.js';
import { v } from './chunk-VQ2WXUA7.js';
import './chunk-X7SCOXRS.js';
import styled from '@emotion/styled';
import { useState, useRef, useEffect, useCallback } from 'react';
import { jsxs, jsx } from '@emotion/react/jsx-runtime';

var BLACK = "#000000";
var WHITE = "#ffffff";
var Button = styled.button(({ $dark }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  width: "100%",
  maxWidth: "400px",
  minHeight: "44px",
  margin: "0 auto",
  padding: "0 16px",
  border: "none",
  borderRadius: "999px",
  background: $dark ? WHITE : BLACK,
  color: $dark ? BLACK : WHITE,
  cursor: "pointer",
  transition: `opacity ${timing("fast")}`,
  "&:hover:not(:disabled)": { opacity: 0.85 },
  "&:focus-visible": { outline: `2px solid ${v.focusRing}`, outlineOffset: "2px" },
  // Sin eventos propios: el toque llega al contenedor y la app puede avisar de lo que falta.
  "&:disabled": { opacity: 0.5, pointerEvents: "none" }
}));
var scriptUrl = (locale) => `https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/${locale.startsWith("es") ? "es_ES" : "en_US"}/appleid.auth.js`;
var CANCELLED = /* @__PURE__ */ new Set([
  "popup_closed_by_user",
  "user_cancelled_authorize",
  "user_trigger_new_signin_flow"
]);
var loading = null;
var loadScript = (locale) => {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = scriptUrl(locale);
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error("appleid"));
    };
    document.head.append(script);
  });
  return loading;
};
var isCancelled = (error) => typeof error === "object" && error !== null && "error" in error && typeof error.error === "string" && CANCELLED.has(error.error);
var fullName = (response) => {
  const { firstName, lastName } = response.user?.name ?? {};
  return [firstName, lastName].filter(Boolean).join(" ").trim() || void 0;
};
var useSuperAppleButton = ({
  clientId,
  redirectUri,
  locale,
  onCredential,
  onError
}) => {
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  useEffect(() => {
    if (clientId) loadScript(locale).catch(() => void 0);
  }, [clientId, locale]);
  const signIn = useCallback(async () => {
    if (!clientId || busy.current) return;
    busy.current = true;
    setPending(true);
    try {
      if (!window.AppleID) await loadScript(locale);
      const apple = window.AppleID;
      if (!apple) throw new Error("appleid");
      apple.auth.init({
        clientId,
        scope: "name email",
        redirectURI: redirectUri ?? window.location.origin,
        usePopup: true
      });
      const response = await apple.auth.signIn();
      const identityToken = response.authorization?.id_token;
      if (!identityToken) throw new Error("appleid");
      onCredential({ identityToken, name: fullName(response) });
    } catch (error) {
      if (!isCancelled(error)) onError?.();
    } finally {
      busy.current = false;
      setPending(false);
    }
  }, [clientId, redirectUri, locale, onCredential, onError]);
  return { signIn, pending };
};
var TEXTS = { es: "Continuar con Apple", en: "Continue with Apple" };
var APPLE_LOGO = "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04c-2.04.027-3.91 1.183-4.961 3.014c-2.117 3.675-.546 9.103 1.519 12.09c1.013 1.454 2.208 3.09 3.792 3.039c1.52-.065 2.09-.987 3.935-.987c1.831 0 2.35.987 3.96.948c1.637-.026 2.676-1.48 3.676-2.948c1.156-1.688 1.636-3.325 1.662-3.415c-.039-.013-3.182-1.221-3.22-4.857c-.026-3.04 2.48-4.494 2.597-4.559c-1.429-2.09-3.623-2.324-4.39-2.376c-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83c-1.207.052-2.662.805-3.532 1.818c-.78.896-1.454 2.338-1.273 3.714c1.338.104 2.715-.688 3.559-1.701";
var SuperAppleButton = ({
  clientId,
  redirectUri,
  onCredential,
  onError,
  locale,
  disabled = false,
  className
}) => {
  const { mode } = useSuperTheme();
  const { signIn, pending } = useSuperAppleButton({
    clientId,
    redirectUri,
    locale,
    onCredential,
    onError
  });
  if (!clientId) return null;
  return /* @__PURE__ */ jsxs(
    Button,
    {
      type: "button",
      $dark: mode === "dark",
      disabled: disabled || pending,
      "aria-busy": pending,
      onClick: () => void signIn(),
      className,
      children: [
        /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", width: "18", height: "18", fill: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ jsx("path", { d: APPLE_LOGO }) }),
        /* @__PURE__ */ jsx(SuperTypography, { as: "span", variant: "label", color: "inherit", children: locale.startsWith("es") ? TEXTS.es : TEXTS.en })
      ]
    }
  );
};

export { SuperAppleButton };
