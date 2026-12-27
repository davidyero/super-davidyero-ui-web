const loading = new Map<string, Promise<void>>();

/**
 * Añade un script externo a `head` una sola vez y espera a que cargue. Si falla, quita la etiqueta
 * para que la siguiente llamada lo reintente. `key` agrupa las URL de un mismo SDK (p. ej. una por
 * idioma) para no cargarlo dos veces.
 */
export const loadScript = (src: string, key: string = src): Promise<void> => {
  const current = loading.get(key);
  if (current) return current;
  const promise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading.delete(key);
      script.remove();
      reject(new Error(`script: ${src}`));
    };
    document.head.append(script);
  });
  loading.set(key, promise);
  return promise;
};
