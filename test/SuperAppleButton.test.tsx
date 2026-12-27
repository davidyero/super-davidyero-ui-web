import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type {
  AppleIdentityServices,
  SuperAppleButtonProps,
} from '../src/components/SuperAppleButton/SuperAppleButton.types';
import { TEST_LABELS } from './renderWithTheme';

const CDN = 'https://appleid.cdn-apple.com/';
const scripts = (): HTMLScriptElement[] =>
  Array.from(document.head.querySelectorAll<HTMLScriptElement>(`script[src^="${CDN}"]`));

// `loadScript` guarda la carga del script en el módulo: cada test lo importa de cero.
const load = async () => {
  vi.resetModules();
  const [{ SuperAppleButton }, { SuperThemeProvider }] = await Promise.all([
    import('../src/components/SuperAppleButton/SuperAppleButton'),
    import('../src/theme/SuperThemeProvider'),
  ]);
  return (props: Partial<SuperAppleButtonProps>): ReactElement => (
    <SuperThemeProvider mode="light" labels={TEST_LABELS}>
      <SuperAppleButton
        clientId="com.app.web"
        locale="es"
        onCredential={() => undefined}
        {...props}
      />
    </SuperThemeProvider>
  );
};

const init = vi.fn<AppleIdentityServices['auth']['init']>();
const signIn = vi.fn<AppleIdentityServices['auth']['signIn']>();

const press = async (): Promise<void> => {
  await act(async () => {
    fireEvent.click(screen.getByRole('button'));
    await Promise.resolve();
  });
};

describe('SuperAppleButton (0.40)', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    window.AppleID = { auth: { init, signIn } };
  });
  afterEach(() => {
    scripts().forEach((s) => s.remove());
    delete window.AppleID;
  });

  it('sin clientId no pinta nada ni carga el script de Apple', async () => {
    const ui = await load();
    render(ui({ clientId: undefined }));
    expect(screen.queryByRole('button')).toBeNull();
    expect(scripts()).toHaveLength(0);
  });

  it('carga el script una vez y pone el texto en el idioma', async () => {
    const ui = await load();
    const { rerender } = render(ui({}));
    expect(screen.getByRole('button', { name: 'Continuar con Apple' })).toBeInTheDocument();
    rerender(ui({ locale: 'en' }));
    expect(screen.getByRole('button', { name: 'Continue with Apple' })).toBeInTheDocument();
    expect(scripts()).toHaveLength(1);
  });

  it('si el script falla lo quita y el toque lo reintenta', async () => {
    delete window.AppleID;
    signIn.mockResolvedValue({ authorization: { id_token: 'jwt' } });
    const onCredential = vi.fn();
    const ui = await load();
    render(ui({ onCredential }));
    await act(async () => {
      scripts()[0]?.dispatchEvent(new Event('error'));
      await Promise.resolve();
    });
    expect(scripts()).toHaveLength(0);

    await press();
    expect(scripts()).toHaveLength(1);
    window.AppleID = { auth: { init, signIn } };
    await act(async () => {
      scripts()[0]?.dispatchEvent(new Event('load'));
      await Promise.resolve();
    });
    await vi.waitFor(() =>
      expect(onCredential).toHaveBeenCalledWith({ identityToken: 'jwt', name: undefined }),
    );
  });

  it('entrega el identity token y el nombre de la primera vez', async () => {
    signIn.mockResolvedValue({
      authorization: { id_token: 'jwt' },
      user: { name: { firstName: 'Ana', lastName: 'Ruiz' } },
    });
    const onCredential = vi.fn();
    const ui = await load();
    render(ui({ onCredential }));
    await press();
    expect(init).toHaveBeenCalledWith({
      clientId: 'com.app.web',
      scope: 'name email',
      redirectURI: window.location.origin,
      usePopup: true,
    });
    expect(onCredential).toHaveBeenCalledExactlyOnceWith({
      identityToken: 'jwt',
      name: 'Ana Ruiz',
    });
  });

  it('las siguientes veces Apple no da el nombre', async () => {
    signIn.mockResolvedValue({ authorization: { id_token: 'jwt' } });
    const onCredential = vi.fn();
    const ui = await load();
    render(ui({ onCredential }));
    await press();
    expect(onCredential).toHaveBeenCalledWith({ identityToken: 'jwt', name: undefined });
  });

  it('cerrar la ventana no es un error; un fallo de verdad sí', async () => {
    const onError = vi.fn();
    const ui = await load();
    render(ui({ onError }));
    signIn.mockRejectedValueOnce({ error: 'popup_closed_by_user' });
    await press();
    expect(onError).not.toHaveBeenCalled();
    signIn.mockRejectedValueOnce({ error: 'popup_blocked_by_browser' });
    await press();
    expect(onError).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button')).toBeEnabled();
  });

  it('mientras la ventana está abierta queda ocupado', async () => {
    signIn.mockReturnValue(new Promise(() => undefined));
    const ui = await load();
    render(ui({}));
    await press();
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });
});
