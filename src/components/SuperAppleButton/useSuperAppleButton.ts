import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  AppleIdentityServices,
  AppleSignInResponse,
  SuperAppleButtonProps,
} from './SuperAppleButton.types';

const scriptUrl = (locale: string): string =>
  `https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/${
    locale.startsWith('es') ? 'es_ES' : 'en_US'
  }/appleid.auth.js`;

/** La persona cerró la ventana o canceló: no es un fallo que haya que enseñar. */
const CANCELLED = new Set([
  'popup_closed_by_user',
  'user_cancelled_authorize',
  'user_trigger_new_signin_flow',
]);

let loading: Promise<void> | null = null;

const loadScript = (locale: string): Promise<void> => {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = scriptUrl(locale);
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      script.remove();
      reject(new Error('appleid'));
    };
    document.head.append(script);
  });
  return loading;
};

const isCancelled = (error: unknown): boolean =>
  typeof error === 'object' &&
  error !== null &&
  'error' in error &&
  typeof error.error === 'string' &&
  CANCELLED.has(error.error);

const fullName = (response: AppleSignInResponse): string | undefined => {
  const { firstName, lastName } = response.user?.name ?? {};
  return [firstName, lastName].filter(Boolean).join(' ').trim() || undefined;
};

type Options = Pick<
  SuperAppleButtonProps,
  'clientId' | 'redirectUri' | 'locale' | 'onCredential' | 'onError'
>;

/** Abre la ventana de Apple y entrega el identity token. */
export const useSuperAppleButton = ({
  clientId,
  redirectUri,
  locale,
  onCredential,
  onError,
}: Options) => {
  const [pending, setPending] = useState(false);
  const busy = useRef(false);

  // Se carga al montar para que el toque abra la ventana al momento: si hay que esperar a la
  // red entre medias, Safari la bloquea. Si falla, el toque lo reintenta.
  useEffect(() => {
    if (clientId) loadScript(locale).catch(() => undefined);
  }, [clientId, locale]);

  const signIn = useCallback(async (): Promise<void> => {
    if (!clientId || busy.current) return;
    busy.current = true;
    setPending(true);
    try {
      if (!window.AppleID) await loadScript(locale);
      const apple: AppleIdentityServices | undefined = window.AppleID;
      if (!apple) throw new Error('appleid');
      apple.auth.init({
        clientId,
        scope: 'name email',
        redirectURI: redirectUri ?? window.location.origin,
        usePopup: true,
      });
      const response = await apple.auth.signIn();
      const identityToken = response.authorization?.id_token;
      if (!identityToken) throw new Error('appleid');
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
