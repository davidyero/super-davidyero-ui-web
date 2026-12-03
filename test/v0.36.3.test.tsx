import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SuperDrawer } from '../src/components/SuperDrawer/SuperDrawer';
import { SuperSidebar } from '../src/components/SuperSidebar/SuperSidebar';
import { SIDEBAR_VARS } from '../src/styles/sidebarVars';
import { renderWithTheme } from './renderWithTheme';

const items = [{ id: 'a', label: 'A' }];

describe('0.36.3: SuperSidebar dentro de SuperDrawer', () => {
  it('el cajón libera el gesto de la lista y quita los huecos', () => {
    renderWithTheme(
      <SuperDrawer open onClose={() => undefined}>
        <SuperSidebar items={items} ariaLabel="Menú" />
      </SuperDrawer>,
    );
    const body = screen.getByRole('navigation').closest('aside')?.parentElement as HTMLElement;
    const styles = getComputedStyle(body);
    expect(styles.getPropertyValue(SIDEBAR_VARS.overscroll).trim()).toBe('auto');
    expect(styles.getPropertyValue(SIDEBAR_VARS.rowGap).trim()).toBe('0px');
    expect(styles.getPropertyValue(SIDEBAR_VARS.sectionGap).trim()).toBe('0px');
  });

  it('fuera del cajón no hay variables: valen los valores de escritorio', () => {
    renderWithTheme(<SuperSidebar items={items} ariaLabel="Menú" />);
    const aside = screen.getByRole('navigation').closest('aside') as HTMLElement;
    expect(getComputedStyle(aside).getPropertyValue(SIDEBAR_VARS.overscroll)).toBe('');
  });
});
