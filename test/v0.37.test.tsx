import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SuperSidebar } from '../src/components/SuperSidebar/SuperSidebar';
import { renderWithTheme } from './renderWithTheme';

const ITEMS = [
  { id: 'home', label: 'Inicio', icon: 'home' },
  { id: 'agents', label: 'Agentes', icon: 'info', section: 'tools' },
];
const SECTIONS = [{ id: 'tools', label: 'Herramientas' }];

describe('0.37 · sangría de las entradas de una sección', () => {
  it('la entrada dentro de una sección lleva sangría; la suelta no', () => {
    renderWithTheme(<SuperSidebar ariaLabel="Menú" items={ITEMS} sections={SECTIONS} />);
    const inSection = screen.getByRole('button', { name: 'Agentes' }).closest('div')
      ?.parentElement as HTMLElement;
    expect(getComputedStyle(inSection).paddingLeft).toBe('12px');
    const loose = screen.getByRole('button', { name: 'Inicio' }).closest('div')
      ?.parentElement as HTMLElement;
    expect(getComputedStyle(loose).paddingLeft).not.toBe('12px');
  });

  it('plegada no hay secciones ni sangría', () => {
    renderWithTheme(<SuperSidebar ariaLabel="Menú" collapsed items={ITEMS} sections={SECTIONS} />);
    expect(screen.queryByRole('button', { name: 'Herramientas' })).toBeNull();
  });
});
