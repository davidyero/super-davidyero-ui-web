import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  SuperLegalConsent,
  isLegalConsentComplete,
} from '../src/components/SuperLegalConsent/SuperLegalConsent';
import { renderWithTheme } from './renderWithTheme';

const setup = (props: Partial<Parameters<typeof SuperLegalConsent>[0]> = {}) => {
  const onTermsChange = vi.fn();
  const onPrivacyChange = vi.fn();
  renderWithTheme(
    <SuperLegalConsent
      termsUrl="https://example.com/terminos"
      privacyUrl="https://example.com/privacidad"
      termsAccepted={false}
      privacyAccepted={false}
      onTermsChange={onTermsChange}
      onPrivacyChange={onPrivacyChange}
      {...props}
    />,
  );
  return { onTermsChange, onPrivacyChange };
};

describe('SuperLegalConsent (0.39)', () => {
  it('dos casillas separadas, cada una con su enlace a su documento', () => {
    setup();
    const boxes = screen.getAllByRole('checkbox');
    expect(boxes).toHaveLength(2);
    expect(screen.getByRole('link', { name: /Términos y condiciones/ })).toHaveAttribute(
      'href',
      'https://example.com/terminos',
    );
    expect(screen.getByRole('link', { name: /Política de privacidad/ })).toHaveAttribute(
      'href',
      'https://example.com/privacidad',
    );
    expect(screen.getByRole('link', { name: /Términos/ })).toHaveAttribute(
      'rel',
      'noopener noreferrer',
    );
  });

  it('cada casilla avisa solo de la suya', () => {
    const { onTermsChange, onPrivacyChange } = setup();
    const [terms, privacy] = screen.getAllByRole('checkbox');
    fireEvent.click(terms!);
    expect(onTermsChange).toHaveBeenCalledWith(true);
    expect(onPrivacyChange).not.toHaveBeenCalled();
    fireEvent.click(privacy!);
    expect(onPrivacyChange).toHaveBeenCalledWith(true);
  });

  it('sin showErrors no regaña; con showErrors marca solo la que falta', () => {
    setup({ termsAccepted: true });
    expect(screen.queryByText(/tienes que aceptar/)).toBeNull();
  });

  it('con showErrors, error en la casilla sin marcar', () => {
    setup({ termsAccepted: true, showErrors: true });
    expect(screen.queryByText(/aceptar los términos/)).toBeNull();
    expect(screen.getByText(/aceptar la política de privacidad/)).toBeInTheDocument();
    const [, privacy] = screen.getAllByRole('checkbox');
    expect(privacy).toHaveAttribute('aria-invalid', 'true');
  });

  it('en inglés por locale', () => {
    setup({ locale: 'en' });
    expect(screen.getByRole('link', { name: /Privacy policy/ })).toBeInTheDocument();
  });

  it('isLegalConsentComplete exige las dos', () => {
    expect(isLegalConsentComplete(true, false)).toBe(false);
    expect(isLegalConsentComplete(false, true)).toBe(false);
    expect(isLegalConsentComplete(true, true)).toBe(true);
  });
});
