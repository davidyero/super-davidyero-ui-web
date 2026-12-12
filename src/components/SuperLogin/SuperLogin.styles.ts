import styled from '@emotion/styled';
import { space } from '../../styles/scale';
import { visuallyHidden } from '../../styles/visuallyHidden';

export const Header = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: space.xxs,
  marginBottom: space.xl,
});

export const Form = styled.form({
  display: 'flex',
  flexDirection: 'column',
  gap: space.lg,
});

/** Campo de cuenta para el gestor de contraseñas: existe en el DOM, pero no se ve ni se enfoca. */
export const HiddenAccount = styled.input(visuallyHidden);

export const Extra = styled.div({
  marginTop: space.lg,
});
