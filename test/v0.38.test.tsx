import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SuperButton } from '../src/components/SuperButton/SuperButton';
import { SuperSegmented } from '../src/components/SuperSegmented/SuperSegmented';
import { renderWithTheme } from './renderWithTheme';

describe('0.38 · variantes de consola', () => {
  it('SuperButton por defecto sigue centrado; align="between" reparte texto y flecha', () => {
    renderWithTheme(
      <>
        <SuperButton rightIcon="chevronRight">Centrado</SuperButton>
        <SuperButton align="between" rightIcon="chevronRight">
          Empezar
        </SuperButton>
      </>,
    );
    const centered = screen.getByRole('button', { name: 'Centrado' })
      .firstElementChild as HTMLElement;
    expect(getComputedStyle(centered).justifyContent).not.toBe('space-between');
    const between = screen.getByRole('button', { name: 'Empezar' })
      .firstElementChild as HTMLElement;
    expect(getComputedStyle(between).justifyContent).toBe('space-between');
  });

  it('loadingText se muestra junto al spinner y el nombre accesible no cambia', () => {
    renderWithTheme(
      <SuperButton loading loadingText="Leyendo alias…">
        Guardar
      </SuperButton>,
    );
    // Nombre exacto: el texto de carga no se suma al nombre accesible (auditoría #501).
    const button = screen.getByRole('button', { name: 'Guardar' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByText('Leyendo alias…')).toHaveAttribute('aria-hidden', 'true');
  });

  it('con align="between" y leftIcon, loadingText tampoco cambia el nombre accesible', () => {
    renderWithTheme(
      <SuperButton loading loadingText="Cargando…" align="between" leftIcon="chevronRight">
        Abrir
      </SuperButton>,
    );
    expect(screen.getByRole('button', { name: 'Abrir' })).toHaveAttribute('aria-busy', 'true');
  });

  it('sin loadingText, en carga solo hay spinner (como antes)', () => {
    renderWithTheme(<SuperButton loading>Guardar</SuperButton>);
    expect(screen.queryByText('Leyendo alias…')).toBeNull();
  });

  it('SuperSegmented: pill por defecto y shape="square" con radio de 2 px', () => {
    const options = [
      { value: 'es', label: 'Español' },
      { value: 'en', label: 'English' },
    ];
    const { unmount } = renderWithTheme(
      <SuperSegmented ariaLabel="Idioma" value="es" onChange={() => {}} options={options} />,
    );
    expect(getComputedStyle(screen.getByRole('tablist')).borderRadius).not.toBe('2px');
    unmount();
    renderWithTheme(
      <SuperSegmented
        ariaLabel="Idioma"
        shape="square"
        value="es"
        onChange={() => {}}
        options={options}
      />,
    );
    expect(getComputedStyle(screen.getByRole('tablist')).borderRadius).toBe('2px');
    expect(getComputedStyle(screen.getByRole('tab', { name: 'English' })).borderRadius).toBe('2px');
  });
});
