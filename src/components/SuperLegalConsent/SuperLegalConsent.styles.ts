import styled from '@emotion/styled';
import { focusVisible, space } from '../../styles/scale';
import { v } from '../../theme/vars';

export const Group = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: space.sm,
});

export const DocLink = styled.a({
  color: v.primary,
  textDecoration: 'underline',
  textUnderlineOffset: '2px',
  borderRadius: '2px',
  '&:focus-visible': focusVisible,
});

/** Texto solo para lectores de pantalla. */
export const SrOnly = styled.span({
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
});
