import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { SuperSidebar } from '../src/components/SuperSidebar/SuperSidebar';
import type { SuperSidebarItem } from '../src/components/SuperSidebar/SuperSidebar';
import { SuperThemeProvider } from '../src/theme/SuperThemeProvider';
import { renderWithTheme, TEST_LABELS } from './renderWithTheme';

const items: SuperSidebarItem[] = [
  { id: 'home', label: 'Inicio', icon: 'info' },
  { id: 'a1', label: 'Costos', icon: 'info', section: 'datos' },
  { id: 'b1', label: 'Usuarios', icon: 'info', section: 'gestion' },
  { id: 'c1', label: 'Gym', icon: 'info', section: 'salud' },
];
const sections = [
  { id: 'datos', label: 'Datos' },
  { id: 'gestion', label: 'Gestión' },
  { id: 'salud', label: 'Salud' },
];

/** Menú con tema que se puede volver a pintar con otras entradas (llegan en diferido). */
const renderMenu = (menuItems: SuperSidebarItem[]) => {
  const ui = (list: SuperSidebarItem[]) => (
    <SuperThemeProvider mode="light" labels={TEST_LABELS}>
      <SuperSidebar ariaLabel="Menú" items={list} sections={sections} singleOpen />
    </SuperThemeProvider>
  );
  const view = render(ui(menuItems));
  return { setItems: (list: SuperSidebarItem[]) => view.rerender(ui(list)) };
};

const expanded = (name: string) =>
  screen.getByRole('button', { name }).getAttribute('aria-expanded');

afterEach(() => window.localStorage.clear());

describe('0.36 · SuperSidebar con singleOpen (acordeón)', () => {
  it('abrir una sección cierra la que estaba abierta', () => {
    renderWithTheme(<SuperSidebar ariaLabel="Menú" items={items} sections={sections} singleOpen />);
    // Sin nada guardado: «Datos» abierta y el resto plegadas.
    expect(expanded('Datos')).toBe('true');
    expect(expanded('Gestión')).toBe('false');
    expect(expanded('Salud')).toBe('false');

    fireEvent.click(screen.getByRole('button', { name: 'Gestión' }));
    expect(expanded('Gestión')).toBe('true');
    expect(expanded('Datos')).toBe('false');

    fireEvent.click(screen.getByRole('button', { name: 'Salud' }));
    expect(expanded('Salud')).toBe('true');
    expect(expanded('Gestión')).toBe('false');
    expect(expanded('Datos')).toBe('false');
  });

  it('se puede cerrar la abierta y quedar todo plegado', () => {
    renderWithTheme(<SuperSidebar ariaLabel="Menú" items={items} sections={sections} singleOpen />);
    fireEvent.click(screen.getByRole('button', { name: 'Salud' }));
    expect(expanded('Salud')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'Salud' }));
    expect(['Datos', 'Gestión', 'Salud'].every((n) => expanded(n) === 'false')).toBe(true);
  });

  it('la sección de la página actual se abre sola y cierra las demás', () => {
    window.localStorage.setItem(
      'sd-sidebar-sections:Menú',
      JSON.stringify({ datos: false, gestion: false, salud: false }),
    );
    renderWithTheme(
      <SuperSidebar ariaLabel="Menú" items={items} sections={sections} activeId="c1" singleOpen />,
    );
    expect(expanded('Salud')).toBe('true');
    expect(expanded('Datos')).toBe('false');
    expect(expanded('Gestión')).toBe('false');
  });

  it('sin singleOpen, varias secciones siguen abiertas a la vez', () => {
    renderWithTheme(<SuperSidebar ariaLabel="Menú" items={items} sections={sections} />);
    expect(expanded('Datos')).toBe('true');
    expect(expanded('Gestión')).toBe('true');
  });

  it('las secciones que llegan después del montaje no se abren todas (#445)', () => {
    const { setItems } = renderMenu(items.slice(0, 1));
    setItems(items);
    expect(
      ['Datos', 'Gestión', 'Salud'].filter((n) => expanded(n) === 'true').length,
    ).toBeLessThanOrEqual(1);
  });

  it('con una ya abierta, la sección que llega tarde queda plegada (#445)', () => {
    const { setItems } = renderMenu(items.slice(0, 2));
    // Sin nada recordado, la única sección que hay arranca abierta.
    expect(expanded('Datos')).toBe('true');
    setItems(items);
    expect(expanded('Datos')).toBe('true');
    expect(expanded('Gestión')).toBe('false');
    expect(expanded('Salud')).toBe('false');
  });
});
