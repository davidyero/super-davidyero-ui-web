import { ReactNode, ReactElement } from 'react';

interface SuperCheckboxProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    /** Texto o contenido (p. ej. con un enlace, como en `SuperLegalConsent`). */
    label?: ReactNode;
    hint?: string;
    error?: string;
    disabled?: boolean;
    id?: string;
    ariaLabel?: string;
    className?: string;
}

/** Casilla de verificación con label, ayuda y error. */
declare const SuperCheckbox: ({ checked, onChange, label, hint, error, disabled, id, ariaLabel, className, }: SuperCheckboxProps) => ReactElement;

export { SuperCheckbox };
export type { SuperCheckboxProps };
