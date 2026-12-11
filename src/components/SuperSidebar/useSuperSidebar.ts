import { useCallback, useEffect, useMemo, useState } from 'react';
import type { SuperSidebarItem, SuperSidebarSection } from './SuperSidebar.types';

const STORAGE_PREFIX = 'sd-sidebar-sections:';

export interface SidebarGroup<TId extends string> {
  /** `null`: entradas sueltas, sin encabezado, en su sitio. */
  section: SuperSidebarSection | null;
  items: Array<SuperSidebarItem<TId>>;
}

const readStored = (key: string): Record<string, boolean> | null => {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, boolean>) : null;
  } catch {
    return null;
  }
};

const writeStored = (key: string, value: Record<string, boolean>): void => {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // Sin almacenamiento (modo privado): se pliega igual, solo que no se recuerda.
  }
};

/**
 * Agrupa las entradas por sección (en el orden de la primera de cada una), deja las
 * sueltas en su sitio y las `standalone` al final, y recuerda qué secciones están plegadas.
 */
export const useSuperSidebar = <TId extends string>(
  items: ReadonlyArray<SuperSidebarItem<TId>>,
  sections: ReadonlyArray<SuperSidebarSection> | undefined,
  storageKey: string,
  activeId?: TId,
  singleOpen = false,
) => {
  const groups = useMemo(() => {
    const meta = new Map((sections ?? []).map((s) => [s.id, s]));
    const out: Array<SidebarGroup<TId>> = [];
    const bySection = new Map<string, SidebarGroup<TId>>();
    const standalone: Array<SuperSidebarItem<TId>> = [];
    for (const item of items) {
      if (item.standalone) {
        standalone.push(item);
      } else if (item.section) {
        let group = bySection.get(item.section);
        if (!group) {
          group = {
            section: meta.get(item.section) ?? { id: item.section, label: item.section },
            items: [],
          };
          bySection.set(item.section, group);
          out.push(group);
        }
        group.items.push(item);
      } else {
        const last = out[out.length - 1];
        if (last && last.section === null) last.items.push(item);
        else out.push({ section: null, items: [item] });
      }
    }
    return { groups: out, standalone };
  }, [items, sections]);

  const sectionIds = useMemo(
    () => groups.groups.flatMap((g) => (g.section ? [g.section.id] : [])),
    [groups],
  );

  // Preferencias al montar (lo recordado). Se leen una vez; lo que se decide después va
  // a `chosen`, que manda sobre ellas.
  const [stored] = useState(() => (typeof window === 'undefined' ? null : readStored(storageKey)));
  const [chosen, setChosen] = useState<Record<string, boolean>>({});

  /**
   * Plegado efectivo de cada sección que existe AHORA. Se calcula en cada render, así que
   * una sección que llega después del montaje (entradas cargadas en diferido) recibe su
   * estado igual que las del principio: con `singleOpen`, plegada si ya hay otra abierta.
   */
  const folded = useMemo(() => {
    const defaults = new Set((sections ?? []).filter((s) => s.defaultCollapsed).map((s) => s.id));
    const preferred = (id: string): boolean => chosen[id] ?? stored?.[id] ?? defaults.has(id);
    if (!singleOpen) return Object.fromEntries(sectionIds.map((id) => [id, preferred(id)]));
    // Acordeón: como mucho una abierta. Gana la que se abrió en esta sesión; si no hay,
    // la primera que se recuerde abierta.
    const open =
      sectionIds.find((id) => chosen[id] === false) ??
      sectionIds.find((id) => !(id in chosen) && !preferred(id));
    return Object.fromEntries(sectionIds.map((id) => [id, id !== open]));
  }, [sectionIds, sections, chosen, stored, singleOpen]);

  // Solo lo que el usuario decide se recuerda; abrir la sección activa al navegar no.
  const [remembered, setRemembered] = useState<Record<string, boolean> | null>(null);
  useEffect(() => {
    if (remembered) writeStored(storageKey, remembered);
  }, [remembered, storageKey]);

  /** Con `singleOpen`, abrir una sección pliega todas las demás. */
  const opening = useCallback(
    (id: string): Record<string, boolean> =>
      singleOpen
        ? { ...Object.fromEntries(sectionIds.map((other) => [other, true])), [id]: false }
        : { ...folded, [id]: false },
    [folded, sectionIds, singleOpen],
  );

  // Si la página actual cae en una sección plegada, la sección se abre sola: al montar y
  // cada vez que se navega a otra entrada.
  const activeSection = items.find((item) => item.id === activeId && !item.standalone)?.section;
  const [openedFor, setOpenedFor] = useState<string | undefined>(undefined);
  const openKey = activeSection ? `${String(activeId)}@${activeSection}` : undefined;
  if (openKey !== openedFor) {
    setOpenedFor(openKey);
    if (activeSection && folded[activeSection]) setChosen(opening(activeSection));
  }

  const toggle = useCallback(
    (id: string) => {
      const next = folded[id] ? opening(id) : { ...folded, [id]: true };
      setChosen(next);
      setRemembered(next);
    },
    [folded, opening],
  );

  return { ...groups, isFolded: (id: string) => Boolean(folded[id]), toggle };
};
