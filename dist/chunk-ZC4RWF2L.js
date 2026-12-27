// src/utils/loadScript.ts
var loading = /* @__PURE__ */ new Map();
var loadScript = (src, key = src) => {
  const current = loading.get(key);
  if (current) return current;
  const promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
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

export { loadScript };
