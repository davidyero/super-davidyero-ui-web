import styled from '@emotion/styled';
import { timing } from '../../styles/motion';
import { v } from '../../theme/vars';

/** Negro en claro y blanco en oscuro: las normas de Apple no dejan usar colores de marca. */
const BLACK = '#000000';
const WHITE = '#ffffff';

/** Mismo alto, forma y ancho máximo que el botón de Google. */
export const Button = styled.button<{ $dark: boolean }>(({ $dark }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  width: '100%',
  maxWidth: '400px',
  minHeight: '44px',
  margin: '0 auto',
  padding: '0 16px',
  border: 'none',
  borderRadius: '999px',
  background: $dark ? WHITE : BLACK,
  color: $dark ? BLACK : WHITE,
  cursor: 'pointer',
  transition: `opacity ${timing('fast')}`,
  '&:hover:not(:disabled)': { opacity: 0.85 },
  '&:focus-visible': { outline: `2px solid ${v.focusRing}`, outlineOffset: '2px' },
  // Sin eventos propios: el toque llega al contenedor y la app puede avisar de lo que falta.
  '&:disabled': { opacity: 0.5, pointerEvents: 'none' },
}));
