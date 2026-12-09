import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SuperModal } from '../src/components/SuperModal/SuperModal';
import { renderWithTheme } from './renderWithTheme';

describe('0.38.2 · SuperModal enfoca sin desplazar', () => {
  it('el foco inicial y el de vuelta van con preventScroll (la hoja móvil no salta)', () => {
    const spy = vi.spyOn(HTMLElement.prototype, 'focus');
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();
    spy.mockClear();

    const { unmount } = renderWithTheme(
      <SuperModal open onClose={() => undefined} title="Menú" mobileSheet>
        <button type="button">Primero</button>
      </SuperModal>,
    );
    expect(screen.getByRole('dialog', { name: 'Menú' })).toBeInTheDocument();
    expect(spy).toHaveBeenCalled();
    for (const call of spy.mock.calls) expect(call[0]).toEqual({ preventScroll: true });

    spy.mockClear();
    unmount();
    expect(spy).toHaveBeenCalledWith({ preventScroll: true });
    spy.mockRestore();
    opener.remove();
  });
});
