import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useSuperSidebar } from '../src/components/SuperSidebar/useSuperSidebar';

const items = [
  { id: 'a', label: 'A', section: 's1' },
  { id: 'b', label: 'B', section: 's2' },
];
const sections = [
  { id: 's1', label: 'S1' },
  { id: 's2', label: 'S2', defaultCollapsed: true },
];

describe('useSuperSidebar persistencia', () => {
  afterEach(() => window.localStorage.clear());

  it('abrir la sección activa por navegación no escribe en el almacenamiento', () => {
    renderHook(() => useSuperSidebar(items, sections, 'k', 'b'));
    expect(window.localStorage.getItem('sd-sidebar-sections:k')).toBeNull();
  });

  it('recuerda lo que el usuario alterna', () => {
    const { result } = renderHook(() => useSuperSidebar(items, sections, 'k', 'a'));
    act(() => result.current.toggle('s1'));
    expect(JSON.parse(window.localStorage.getItem('sd-sidebar-sections:k') ?? '{}')).toMatchObject({
      s1: true,
    });
  });
});
