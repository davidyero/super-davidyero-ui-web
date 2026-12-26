import { ReactElement } from 'react';

/** Lo que Apple entrega al terminar: el identity token y, solo la primera vez, el nombre. */
interface AppleCredential {
    identityToken: string;
    /** Apple solo da el nombre en la primera autorización de cada persona. */
    name?: string;
}
interface SuperAppleButtonProps {
    /** Services ID de Sign in with Apple. Sin él, el botón no se pinta. */
    clientId: string | undefined;
    /** URL de retorno dada de alta en el Services ID. Por defecto, el origen de la página. */
    redirectUri?: string;
    /** Recibe el identity token (JWT) para mandarlo al backend (`POST /auth/apple`). */
    onCredential: (credential: AppleCredential) => void;
    /** Apple falló o el navegador bloqueó la ventana. Cerrarla a mano no avisa. */
    onError?: () => void;
    /** Idioma del texto del botón: `es`, `en`… */
    locale: string;
    /** Atenuado y sin acción (p. ej. mientras se envía otro formulario). */
    disabled?: boolean;
    className?: string;
}
interface AppleSignInResponse {
    authorization?: {
        id_token?: string;
    };
    user?: {
        name?: {
            firstName?: string;
            lastName?: string;
        };
    };
}
/** Lo mínimo de Sign in with Apple JS que usamos. */
interface AppleIdentityServices {
    auth: {
        init: (options: {
            clientId: string;
            scope: string;
            redirectURI: string;
            usePopup: boolean;
        }) => void;
        signIn: () => Promise<AppleSignInResponse>;
    };
}
declare global {
    interface Window {
        AppleID?: AppleIdentityServices;
    }
}

/**
 * "Continuar con Apple" (Sign in with Apple JS, en ventana emergente). Entrega el identity
 * token por `onCredential`. Sin `clientId` no se pinta.
 */
declare const SuperAppleButton: ({ clientId, redirectUri, onCredential, onError, locale, disabled, className, }: SuperAppleButtonProps) => ReactElement | null;

export { SuperAppleButton };
export type { AppleCredential, SuperAppleButtonProps };
