import type { ReactNode } from 'react';

export interface SuperCheckboxProps {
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
