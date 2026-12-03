/**
 * Lo que cambia en `SuperSidebar` cuando va dentro de un `SuperDrawer` (móvil). El cajón
 * pone las variables y la barra las lee con su valor de escritorio por defecto.
 *
 * `overscroll`: Chrome (desde la 144) aplica `overscroll-behavior: contain` también a una
 * lista que no desborda, y el gesto no pasaba al cajón: el menú no se podía desplazar.
 */
export const SIDEBAR_VARS = {
  overscroll: '--sd-sidebar-overscroll',
  rowGap: '--sd-sidebar-row-gap',
  sectionGap: '--sd-sidebar-section-gap',
} as const;

export const sidebarInDrawer: Record<string, string> = {
  [SIDEBAR_VARS.overscroll]: 'auto',
  [SIDEBAR_VARS.rowGap]: '0px',
  [SIDEBAR_VARS.sectionGap]: '0px',
};
