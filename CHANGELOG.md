# Changelog — @davidyero/ui-web

## 0.40.1 — 2026-12-27

- **Fix: `SuperGoogleButton` ya no deja etiquetas `<script>` muertas en `head`** cuando falla la carga
  de Google y se reintenta. El cargador que repetían `SuperGoogleButton` y `SuperAppleButton` pasa al
  util interno `utils/loadScript.ts`. Sin cambios de API.

## 0.40.0 — 2026-12-26

- Nuevo **`SuperAppleButton`** (`@davidyero/ui-web/SuperAppleButton`): «Continuar con Apple» con Sign in
  with Apple JS en ventana emergente. Entrega `{ identityToken, name? }` por `onCredential` para
  `POST /auth/apple`; Apple solo da el nombre la primera vez. Mismo alto, forma y ancho que
  `SuperGoogleButton`, negro en claro y blanco en oscuro. Sin `clientId` (Services ID) no se pinta.
  - `onError` avisa si Apple falla o el navegador bloquea la ventana; cerrarla a mano no avisa.
  - La web que lo use añade `https://appleid.cdn-apple.com` a `script-src` de su CSP y da de alta su
    dominio y su URL de retorno (por defecto, el origen) en el Services ID.

## 0.39.4 — 2026-12-18

- **`dist/` regenerado.** Hasta ahora `dist/` (lo único que reciben las apps, `files: ["dist"]`) no incluía
  los cambios de 0.39.1 y 0.39.2 (fix de `useSuperSidebar`, `touchTarget`, inicial de `SuperBrand`,
  `visuallyHidden`). Esos cambios llegan de verdad en 0.39.4: fija la etiqueta `v0.39.4`, no `0.39.1`–`0.39.3`.

## 0.39.3 — 2026-12-13

- `package-lock.json` sincronizado con la versión del paquete (seguía en 0.38.3).

## 0.39.2 — 2026-12-12

- Nuevo `visuallyHidden` en `styles/visuallyHidden.ts`: el CSS de ocultación visual que repetían
  `SuperLegalConsent` (`SrOnly`) y `SuperLogin` (`HiddenAccount`). Sin cambio visual.
- README: `SuperLegalConsent` en la tabla de componentes.

## 0.39.1 — 2026-12-11

- **Fix: `useSuperSidebar` ya no escribe en `localStorage` durante el render.** La escritura pasa
  a un efecto y solo recuerda lo que el usuario decide al pulsar un encabezado; la sección que se
  abre sola al navegar a una entrada activa ya no se recuerda.
- `SuperBrand`: la inicial (sin `logo`) usa el radio del tema (`radius.md` / `radius.sm`) y un
  tamaño de fuente derivado del logo (la mitad), en lugar de 10/8px y 18/15px literales.
- Se extrae `touchTarget` a `styles/scale.ts`, usado por las entradas, los encabezados y
  `SuperDropdown`. Sin cambio visual: los encabezados ya medían 44px con `pointer: coarse`.
- El contador del sidebar pinta su número con `SuperTypography` (`label`), sin fuente literal.

## 0.39.0 — 2026-12-11

- **Nuevo: `SuperLegalConsent`** (`@davidyero/ui-web/SuperLegalConsent`). Es el
  consentimiento del registro: términos y privacidad en **dos casillas separadas, las dos
  obligatorias**, cada una con el enlace a su documento (se abre en otra pestaña, avisado para
  lectores de pantalla). Decisión de David del 2026-12-11; es la regla L-ACE de auditar-legal.
  - Props: `termsUrl`, `privacyUrl`, `termsAccepted`, `privacyAccepted`, `onTermsChange`,
    `onPrivacyChange`, `showErrors` (la app lo activa al intentar enviar), `disabled`,
    `locale` y `labels`. Textos ES/EN en `SUPER_LEGAL_CONSENT_TEXTS`.
  - `isLegalConsentComplete(terms, privacy)` es la condición para dejar enviar.
  - El backend lo espera así: el registro manda `acceptedTerms: true` y `acceptedPrivacy:
    true` (backend ≥ 0.26.x, `src/shared/legal`).
- `SuperCheckbox`: `label` acepta contenido (`ReactNode`), no solo texto, para poder llevar un
  enlace. Compatible: un texto sigue valiendo igual.

## 0.38.3 — 2026-12-09

- Comentario de `useSuperModal`: dice «Con `preventScroll`», como hace el código, y sin la
  frase repetida (auditoría #530). Sin cambios de comportamiento: las apps no necesitan
  actualizar.

## 0.38.2 — 2026-12-08

- **Arreglo: la hoja móvil de `SuperModal` (`mobileSheet`) ya no «sube y vuelve a bajar» al
  abrir.** El primer foco se ponía con `focus()` mientras la hoja seguía en
  `translateY(100%)`, fuera de la pantalla, y el navegador desplazaba el velo (que tiene
  `overflow: auto`) para enseñar ese botón: en Chrome a 390 px el velo saltaba 465 px y
  volvía a 0 mientras la hoja subía. Ahora el foco inicial y el de vuelta al cerrar van con
  `preventScroll`, y la hoja sube en un solo movimiento. Test nuevo.

## 0.38.1 — 2026-12-07

Arreglos de la auditoría de ui-web.

- **Arreglo (#501): `loadingText` ya no cambia el nombre accesible del botón.** En 0.38.0 el
  texto de carga se sumaba al nombre («Guardar Leyendo alias…»), al revés de lo que decía el
  changelog. Ahora es solo visual (`aria-hidden`): el nombre sigue siendo el de `children` y
  el estado de carga lo anuncia `aria-busy`. Test con el nombre exacto, también con
  `align="between"` y `leftIcon`.
- **`SuperButton` (#502):** el bloque de `leftIcon` y `children` se escribe una sola vez; con
  `align="between"` se envuelve en `Lead`. Sin cambios visuales.
- **Dependencias (#500):** `@testing-library/jest-dom` pasa a 8.0.0 (solo pide Node ≥ 22,
  Vitest 5 y `@testing-library/dom` 10, que ya se cumplen; 177 tests en verde). Se quedan:
  - `@types/node` en 22: el CI corre en Node 22 y los tipos deben coincidir con el runtime;
    con los de la 26 se podrían usar APIs que en Node 22 no existen.
  - `typescript` en 6: la 7 rompe `typescript-eslint` 8.74, que exige `typescript < 6.1`.
    Se sube cuando `typescript-eslint` la soporte.

## 0.38.0 — 2026-12-06

Variantes de consola (las pide SuperEagleMail para igualar su PDF). Todo aditivo: sin las
props nuevas, nada cambia.

- **`SuperButton align="between"`**: texto (y `leftIcon`) a la izquierda y `rightIcon` a la
  derecha, como «Empezar →». Por defecto `center`, igual que antes.
- **`SuperButton loadingText`**: texto junto al spinner mientras `loading` («Leyendo
  alias…»). El botón conserva su ancho y su nombre accesible; con `align="between"` el
  spinner y el texto van a la izquierda. Sin él, solo el spinner, como hasta ahora.
- **`SuperSegmented shape="square"`**: pista, fondo de la activa y opciones rectos (radio
  de 2 px). Por defecto `pill`.

## 0.37.0 — 2026-12-04

- **`SuperSidebar`: las entradas de una sección van con sangría** (`SIDEBAR_SECTION_INDENT`,
  12px), para que se vea qué cuelga de cada encabezado. Igual en móvil y en escritorio.
  Con la barra plegada (`collapsed`) no hay secciones y no cambia nada. Las entradas
  sueltas y las `standalone` siguen alineadas con los encabezados. El toque sigue en 44px
  y el texto que no cabe se corta con «…».

## 0.36.3 — 2026-12-03

- **Arreglo: el menú del móvil no hacía scroll.** `SuperSidebar` dentro de `SuperDrawer`
  llevaba `overscroll-behavior: contain` en una lista que no desborda. Chrome (desde la 144) lo
  aplica igual y el gesto no llegaba al cajón. Dentro del cajón ahora es `auto`; el propio
  cajón lleva `contain`, así que el fondo no se mueve. Fuera del cajón no cambia.
- **Filas juntas en el móvil**: dentro del cajón se quita el hueco entre filas y secciones.
  La zona táctil sigue en 44px.
- `SuperDrawer` deja libre la zona segura de abajo (`safe-area-inset-bottom`).

## 0.36.2 — 2026-12-01

- **Arreglo: `SuperSidebar` con `singleOpen` y entradas que llegan tarde** (auditoría #445).
  Si las secciones aparecían después del montaje (menú cargado en diferido), quedaban todas
  abiertas. Ahora el plegado se calcula en cada render sobre las secciones que existen: como
  mucho una abierta, y la que llega tarde queda plegada si ya hay otra abierta. Sin
  `singleOpen`, una sección con `defaultCollapsed` que llega tarde también arranca plegada.
- **Encabezados de sección de 44px en táctil** (`pointer: coarse`), como las entradas (#446).
- Los ids de sección se calculan de una sola forma en `useSuperSidebar` (#447).
- README: la fila de `SuperSidebar` recoge `sections`, `storageKey`, `singleOpen` y las
  props de las entradas (#448).
- Tests del acordeón sin clics repetidos: cada clic se comprueba una vez (#449).

## 0.36.1 — 2026-11-30

- **`SuperSidebar` más compacto**: las entradas pasan de 44 a 36px de alto mínimo, igual que
  los encabezados de sección. La entrada activa ya no se ve como un bloque grande. En
  pantallas táctiles (`pointer: coarse`) siguen en 44px.

## 0.36.0 — 2026-11-30

- **`SuperSidebar` con `singleOpen` (acordeón)**: solo una sección abierta a la vez. Abrir
  otra pliega la que estaba abierta, también cuando se abre sola por ser la de la página
  actual. Arranca con una abierta como mucho. Aditivo: por defecto sigue como antes.

## 0.35.1 — 2026-11-22

- **Arreglo: el riel de `SuperSidebar` (`collapsed`) con muchas entradas** ya no se sale por
  abajo bajo el pie. Con unas 45 entradas (el dashboard), los iconos quedaban bajo tema,
  idioma y salir. Ahora la lista hace scroll también plegada (`overflowY: auto`,
  `overflowX: hidden`).
- **`SuperTooltip` se coloca con `position: fixed`** junto al elemento al pasar el ratón o
  enfocar, así que ningún contenedor con scroll lo recorta (el del riel, una tabla, un modal).
- **La sección de la página actual se abre sola**: si `activeId` cae en una sección plegada,
  se despliega al montar y cada vez que se navega a otra entrada. El usuario puede volver a
  plegarla.
- **`leading` en la entrada: icono propio** en lugar de `icon` (gana a `icon`), p. ej. el
  logo de cada app en «Mis apps» del backoffice. Va en una caja de 20×20, también en el
  riel. `icon` pasa a ser opcional cuando hay `leading`. Aditivo.

## 0.35.0 — 2026-11-22

- **`SuperSidebar` con secciones, contadores y entradas sueltas**, para que el dashboard y el
  backoffice dejen sus copias locales (lo piden los dos). Aditivo: sin estas props se ve igual.
  - `section` en la entrada y `sections` (`{ id, label, defaultCollapsed? }`) la agrupan
    bajo un encabezado plegable: botón con `aria-expanded` y la flecha girando en `fast`;
    se pliega en `base` con `inOut`. Se recuerda en el navegador qué secciones están
    plegadas (`storageKey`, por defecto `ariaLabel`). Con la barra plegada (`collapsed`),
    cada sección es una raya y no se pliega.
  - `standalone`: la entrada va al final, fuera de las secciones y siempre visible.
  - `badge` (número; `0` o sin valor no se pinta; más de 99 sale «99+») con `badgeLabel`
    para el nombre accesible («Apps, 3 por revisar»). Con la barra plegada, el contador va
    sobre la esquina del icono.
  - `trailing`: algo propio a la derecha (icono o insignia de la app), solo con la barra
    completa.
  - Nuevo tipo `SuperSidebarSection`. Ejemplo en el playground.

## 0.34.0 — 2026-11-22

- **Tokens de movimiento en `@davidyero/ui-web/motion`** (regla 14 de la UX,
  `proyecto-claude/movimiento.md`): `motion.duration` (`instant` 100, `fast` 150, `base` 220,
  `slow` 280, `intro` 560, `spin` 900, `shimmer` 1400, `pulse` 1600), `motion.easing` (`out`,
  `in`, `inOut`, `overshoot`, `linear`), `offset`, `scale`, `stagger` y `shake`, más
  `timing()`, `transitionOf()`, `reducedMotion`, `prefersReducedMotion()` y
  `staggerDelay()`. Son los únicos milisegundos y curvas de la librería.
- `transition` y `slide` de `scale` quedan como alias de `fast` y `base` con `easing.out`.
  El hover pasa de `150ms ease` a `150ms easing.out`; los indicadores de `SuperTabs` y
  `SuperSegmented`, de 260 a 220 ms.
- **Migrado a los tokens:**
  - la tarjeta de `SuperAuthTemplate` (360 → 280 ms; sale en 220 con `easing.in`);
  - el ancho de `SuperSidebar` (`slow` + `inOut`);
  - el arrastre de `SuperModal` (180 ms `ease-out` → `base` + `out`);
  - el menú de `SuperDropdown` (120 ms → `base` con `scale.enter`; flecha en `fast`);
  - `SuperLoader` y `SuperIcon spin` (`spin`), `SuperSkeleton` (`shimmer` lineal),
    `SuperTooltip` (`base`) y `SuperBarChart`.
- **Microinteracciones:**
  - `SuperButton` y `SuperCard` táctil escalan a 0.97 al pulsar (no si está deshabilitado
    o cargando);
  - `SuperInput` se sacude una vez (±6 px, 280 ms) cuando aparece o cambia el error, o
    cuando cambia la nueva prop `shakeKey` con el campo inválido;
  - `SuperModal` y `SuperDrawer` entran en `slow` y **salen en `base`** (se quedan montados
    durante la salida, sin recibir toques), con el velo fundido en `fast`;
  - los toasts de Ding entran y se apilan en `base` + `out`;
  - la bolita de `SuperSwitch` y el icono de `SuperLocaleThemeSwitch` usan `overshoot`
    (la bolita pasa de animar `left` a `transform`);
  - nuevo `useStagger` (`@davidyero/ui-web/useStagger`) para la primera carga de una lista.
- Con «Reducir movimiento», lo que se desliza o escala pasa a fundido en `fast` o no se
  mueve, y los spinners giran a la mitad de velocidad.
- Sin cambiar todavía: los dos bucles decorativos de fondo de `SuperAuthTemplate` (manchas
  de 18 y 23 s y la cinta de 28 s). El estándar prohíbe bucles que no sean de carga, pero
  quitarlos cambia el login que ya está aprobado, así que la decisión es de David.

## 0.33.0 — 2026-11-21

- **`SuperThemeProvider` mantiene `<html lang>` al día.** Nueva prop opcional `locale` (el
  idioma activo de la app): al montarse y en cada cambio de idioma escribe
  `document.documentElement.lang`, para los lectores de pantalla y el traductor del navegador.
  Sin `locale` no toca nada (compatible).

## 0.32.0 — 2026-11-20

- **`SuperLogin` trae sus textos por defecto**, iguales en las cinco webs de uso propio
  (backoffice, dashboard, SuperOffice, SuperAppsInfo y Super QA Reports): título
  «Bienvenido de vuelta», subtítulo «La misma contraseña de todas tus webs.», campo
  «Contraseña» y botón «Entrar» (en inglés «Welcome back», «The same password for all your
  sites.», «Password», «Sign in»). Nueva prop `locale` (`es` por defecto) y `labels` pasa a
  ser opcional y parcial: solo cambia lo que se pase. Los textos viven en
  `SUPER_LOGIN_TEXTS`, así se cambian en un solo sitio.
- **`SuperLocaleThemeSwitch` trae sus textos por defecto** según `locale`, para que el nombre
  accesible sea el mismo en todas las webs: «Cambiar a inglés» / «Cambiar a español» y
  «Cambiar a tema claro» / «Cambiar a tema oscuro» (en inglés «Switch to English»…). `labels`
  pasa a ser opcional y parcial (`SUPER_LOCALE_THEME_SWITCH_TEXTS`). Las píldoras de
  `look="segmented"` se llaman «Idioma» y «Tema» por defecto.
- Compatible: quien ya pasa `labels` completos ve lo mismo que antes.

## 0.31.0 — 2026-11-20

- **`SuperBrand`, la marca de la web (logo + nombre)**, para que el login sea idéntico en
  todas las webs de uso propio (lo pide Super QA Reports). Hasta ahora cada web montaba su
  propia fila de logo y nombre para `SuperLogin brand` (backoffice, SuperOffice, SuperAppsInfo).
  `size="md"` en el login (logo de 36 px, nombre en `h3`) y `size="sm"` en el sidebar (28 px).
  `logo` recibe el SVG de la app; sin él, la inicial sobre el color de marca. `hideName`
  deja solo el logo, con el nombre para lectores de pantalla. Aditivo.

## 0.30.0 — 2026-11-20

- **`SuperModal` con `mobileSheet` se cierra arrastrando hacia abajo** el asa o la cabecera
  (lo pide Splitio para su menú móvil). La hoja sigue al dedo; al soltar cierra si bajó
  96 px o más, o con un gesto rápido, y si no vuelve a su sitio (sin animación con
  `prefers-reduced-motion`). Solo por debajo de `md`; el botón de cerrar no arrastra.
  El asa tiene ahora una zona táctil más alta (la raya sigue midiendo 40×4).
  Aditivo: tocar fuera, Escape, la trampa de foco y el foco de vuelta no cambian.
- **`SuperGoogleButton` encaja con el formulario** (lo pide Splitio, login en oscuro):
  - el hueco lleva `color-scheme: light`, así el iframe de Google queda transparente y en
    oscuro ya no sale la caja blanca rectangular alrededor del botón `filled_black`;
  - el botón mide exactamente el ancho del hueco (entre 200 y 400 px, el rango de Google)
    y se vuelve a pintar si cambia (`ResizeObserver`), así no sobresale de los campos.

## 0.29.0 — 2026-11-20

- Nuevo **`SuperLogin`**: el login de las webs de uso propio (backoffice, dashboard,
  SuperOffice y SuperAppsInfo), la misma pantalla en todas. Es `SuperAuthTemplate` con un
  formulario de **solo contraseña**: campo con ojo y `autoFocus`, botón con `loading` que no
  deja enviar vacío ni dos veces, `error` enlazado al campo y la versión al pie (`version`, con `credit` opcional detrás).
  `account` añade un campo oculto para que el gestor de contraseñas ofrezca guardarla.
  La petición, la sesión y los toasts siguen en la app. Aditivo: nada cambia.

## 0.28.0 — 2026-11-17

- **`SuperTypography` acepta `successText`, `warningText`, `dangerText` e `infoText`** como
  `color`: el tono semántico legible sobre la superficie (los tokens ya existían). Lo pide
  SuperOffice, que pinta en naranja legible el contexto alto y quién necesita respuesta.
  Aditivo: nada de lo anterior cambia.

## 0.27.0 — 2026-11-16

- Nuevo **`SuperChip`** (lo pide Splitio para el filtro por pagador, que lo tenía en local):
  con `selected` es un interruptor (`aria-pressed`) y, marcado, va en `primarySoft` con
  `primarySoftText`, en claro y en oscuro; solo con `onClick`, un botón; sin ninguno, una
  etiqueta. `leading` (avatar o icono, recorta el relleno de ese lado), `size` (`sm` 32 px
  por defecto, `md` 40 px) y `disabled`.
- **`SuperChipGroup`**: la fila de chips (salta de línea) con `role="group"` y `ariaLabel`.

## 0.26.1 — 2026-11-16

- `npm run build` da 6 GB de heap a Node: la generación de tipos (DTS) de tsup se quedaba sin
  memoria y tumbaba el CI desde la 0.21.0. El código publicado no cambia.

## 0.26.0 — 2026-11-16

Auditoría nocturna:

- **`SuperTooltip` acepta `block`**: ocupa todo el ancho y deja cortar el texto de dentro.
  Sustituye a los tres `styled(SuperTooltip)` que hacían lo mismo en `SuperSidebar`,
  `SuperBarChart` y `SuperListItem`.
- **`SuperSidebar` plegada**: el nombre de cada entrada ya no queda recortado. La lista no
  hace scroll cuando está plegada (el `overflow` recortaba el tooltip, que sale por la
  derecha de los 64 px); completa, sigue con scroll.
- **`SuperListItem` clicable con `subtitleTooltip`**: el subtítulo ya no es enfocable dentro
  del `<button>` (HTML inválido); el nombre del botón ya lleva el subtítulo entero. Sin
  `onClick` sigue enfocable. Documentado que `meta` y `trailing` no llevan controles si la
  fila es clicable.
- Esqueletos sin medidas sueltas: `SuperBarChart` usa `BAR_HEIGHT` y `SuperStatCard` saca
  el alto de la línea de `display`/`h1`.
- Comentarios de tipos de `SuperBadge` y `SuperLocaleThemeSwitch` más cortos. El playground
  enseña el badge `role="test"`.

## 0.25.0 — 2026-11-15

Bloques de dashboard (los pide super-apps-info):

- **`SuperStatCard`**: KPI con etiqueta, cifra, icono y delta (`trend: 'up' | 'down' |
  'neutral'` → verde, rojo o neutro, con flecha). `size: 'sm' | 'md'` y `loading` con el
  esqueleto de la misma forma.
- **`SuperBarChart`**: barras horizontales con los colores del tema (`tone`), sin librería
  de gráficas. Nombre y valor arriba, barra debajo: cabe igual en móvil que en escritorio.
  Tooltip al pasar el ratón o enfocar (la app formatea la cuota), transición del ancho
  (sin ella con `prefers-reduced-motion`) y `loading`.
- **`SuperListItem`**: fila con `leading` (avatar), título, subtítulo truncado (con
  tooltip opcional), `meta` (badges) y `trailing`. Clicable con `onClick`.
- **`SuperSidebar`**: navegación lateral completa o `collapsed` (solo iconos, con el nombre
  en tooltip). Entradas con `href` navegan con el `LinkComponent` del provider.
- `SuperTooltip` acepta `placement="right"`. `SuperCard` deja pasar `aria-busy`.
- Iconos por defecto nuevos: `trendUp` y `trendDown`.

## 0.24.2 — 2026-11-15

- `SuperModal` con `mobileSheet`: en móvil el footer también usa el margen lateral del sheet,
  así los botones quedan alineados con la cabecera y el cuerpo.
- Fuera `data-sd-modal-sheet` del fondo: solo lo leía un test. El test comprueba ahora el asa.

## 0.24.1 — 2026-11-14

- `SuperModal` con `mobileSheet`: en móvil la cabecera usa el mismo margen lateral que el
  cuerpo, así el título queda alineado con el contenido.

## 0.24.0 — 2026-11-14

- `SuperModal` acepta **`mobileSheet`**: por debajo de `md` (900 px, móvil y Fold) se abre
  como bottom sheet, pegado abajo y a todo el ancho, con asa, esquinas de arriba
  redondeadas, alto máximo del 90 % y respeto del área segura. Sube desde abajo en 220 ms,
  sin animación con `prefers-reduced-motion`. En escritorio no cambia, y sin la prop
  tampoco.

## 0.23.1 — 2026-11-13

- Tests de **`SuperGoogleButton`** (`test/SuperGoogleButton.test.tsx`), que entró sin ninguno:
  sin `clientId` no se pinta ni carga el script; carga `gsi/client` una sola vez aunque haya
  varios botones; inicializa en popup y pinta el botón; entrega el ID token por
  `onCredential` (el último callback, ignorando respuestas sin `credential`); si el script
  falla, el siguiente montaje reintenta la carga; desmontado antes de cargar no pinta; y
  vuelve a pintar el botón, sin duplicarlo, al cambiar tema o idioma. El código publicado no
  cambia.

## 0.23.0 — 2026-11-13

- `SuperLocaleThemeSwitch` acepta **`look="segmented"`**: dos `SuperSegmented` de iconos con
  las dos opciones a la vista (banderas de Colombia y EE. UU., sol naranja y luna amarilla),
  igual que el selector de la app RN de Splitio y el de Agenda Pilates. `size` (`sm` 36 px
  para cabeceras, `md` 44 px) y `labels.language` / `labels.theme` como nombre accesible de
  cada píldora. Sin `look` no cambia nada (`toggle`, el de Gazella).

## 0.22.0 — 2026-11-12

- Nuevo **`SuperGoogleButton`**: "Continuar con Google" con el botón oficial de Google
  Identity Services (carga `accounts.google.com/gsi/client` una sola vez, modo popup). Entrega
  el ID token por `onCredential` para `POST /auth/google`. Tema `outline` en claro y
  `filled_black` en oscuro, según `SuperThemeProvider`. Sin `clientId` no se pinta. Sale del
  `GoogleButton` de Gazella web para que todas las webs usen el mismo.

## 0.21.1 — 2026-11-12

- README: la fila de `toast` ya no anuncia `durationMs` (se ignora desde 0.21.0) y dice la
  duración fija.
- El comentario «Componente ÚNICO…» queda solo en `SuperLocaleThemeSwitch.tsx` y
  `SuperPrefToggle.tsx`; se quitan las copias de sus `.styles`, `.types` y `.glyphs`.

## 0.21.0 — 2026-11-11

- Toasts con **duración fija en todo el ecosistema**: 5 s, y 7,5 s los de error
  (`TOAST_DURATION_MS`, `TOAST_ERROR_DURATION_MS`). `durationMs` queda obsoleto y se ignora.
- **Todos los toasts tienen botón ✕ para cerrarlos.** Ding solo lo pinta en los toasts sin
  cierre automático, así que se le pasa `duration: 0` y el temporizador lo lleva el store.
  Cerrar con la ✕ o arrastrándolo cierra también en el store.
- Arreglo: al llegar un toast nuevo (Ding transforma el que había), el temporizador del
  anterior ya no cierra antes de tiempo el nuevo.

## 0.20.0 — 2026-11-11

- `SuperToast` por dentro usa **Ding** (`@yusufceng1z/ding-react` 0.0.4, MIT, fijada exacta):
  física de muelle y un solo toast que se transforma en su sitio en vez de apilarse. La API
  pública no cambia: las apps siguen llamando a `toast.success()/error()…` de
  `@davidyero/ui-web/toast` y montan `<SuperToast />` una vez en la raíz.
- Con título, el título es la línea principal y el mensaje la segunda (`description`). La
  acción se ejecuta y cierra el toast; cerrar en el store cierra en Ding.
- Tema (`mode`), posición y textos (`labels.dismiss`) salen de `SuperThemeProvider`; colores
  desde los tokens (`surfaceElevated`, `text`, `success`, `danger`, `warning`, `info`) y la
  tipografía de la app. Nuevo `labels.notifications` (opcional) para nombrar la región de
  avisos en el idioma de la app.
- Tests: los de toast comprueban el puente con Ding (jsdom no anima).

## 0.19.0 — 2026-11-11

- `SuperLocaleThemeSwitch`: el selector **único** de idioma y tema del ecosistema (el de
  Gazella, igual en todas las apps). Dos botones redondos de 44 px y un clic: bandera del
  idioma activo (Colombia = español, EE. UU. = inglés, con `SuperFlag`) y sol/luna (SVG
  propio de Material Symbols rounded). Sin stores: props `locale`/`onLocaleChange`,
  `mode`/`onModeChange`, `labels` (desde el i18n de la app), `variant` (`soft` por defecto o
  `surface`), `align` y `showLabels`.
- `SuperPrefToggle`: su botón base (`glyph`, `glyphKey`, `ariaLabel`, `label`, `variant`,
  `tone` `sun`/`night`). El glifo gira y aparece al cambiar (300 ms; nada con
  `prefers-reduced-motion`). Colores fijos de sol (#f28c18 / #ffa53a), noche (#2d3070) y
  luna (#ffd36b) en `PREF_COLORS`; el fondo y la sombra salen de los tokens
  (`surfaceSunken`, `surface`, `shadow.md`).

## 0.18.1 — 2026-11-11

- Tests: el de 0.17 ya cuenta `role-test` entre los iconos de rol (fallaba desde 0.18.0) y
  `v0.18.test.tsx` cubre el icono `role-test`, `ROLE_BADGE.test` y `SuperBadge role="test"`.

## 0.18.0 — 2026-11-10

- Rol TEST de las cuentas de prueba (GretaBot y la de tiendas SuperTest): icono `role-test`
  (matraz con líquido y burbujas, mismo trazo que los de rol) y `SuperBadge role="test"`
  (tono `info`). El texto lo da la app desde su i18n; que una cuenta es TEST lo decide el
  backend (`testRole: 'TEST'` o `GET /api/<slug>/test-user/account`), nunca el cliente.

## 0.17.0 — 2026-11-10

- Iconos de los roles de equipo en `SuperIcon`, mismo trazo que los de plan: `role-owner`
  (corona), `role-admin` (escudo con check), `role-editor` (lápiz), `role-viewer` (ojo),
  `role-reception` (campana), `role-staff` (carnet), `role-member` (persona) y
  `role-moderator` (mazo). `role-thanos` y `role-superthanos` son alias de los guanteletes
  de plan.
- `SuperBadge` acepta `role` (`SuperRole`): pone el icono y el tono del rol. `ROLE_BADGE`
  exporta ese mapa. Si llegan `plan` y `role`, gana `plan`.

## 0.16.0 — 2026-11-10

- Iconos de los 5 planes del ecosistema en `SuperIcon`, en SVG propio: `plan-free` (brote),
  `plan-lite` (corazón), `plan-pro` (copa), `plan-thanos` (guantelete con gemas) y
  `plan-superthanos` (el guantelete dorado con gemas de color y destello; el único con color
  fijo). `thanos` y `superthanos` siguen como alias.
- `SuperBadge` acepta `plan` (`SuperPlan`): pone el icono y el tono del plan. `PLAN_BADGE`
  exporta ese mapa para quien lo necesite fuera de una insignia.

## 0.15.1 — 2026-11-10

- `SuperModal` y `SuperDrawer`: al bloquear el scroll quitan el hueco de `scrollbar-gutter:
  stable` (en `html` y `body`) y lo compensan con `padding-right`. Con barras clásicas ya no queda
  una franja sin velo a la derecha ni salta el contenido.

## 0.15.0 — 2026-11-10

- `SuperDropdown` dentro de `SuperModal` o `SuperDrawer`: la lista (en portal) usa la capa nueva
  `zIndex.popover` (1100, entre modal y toast) y ya no queda debajo del diálogo. `SuperTooltip`
  tiene su propia capa `zIndex.tooltip` (1150).
- Escape con la lista de un `SuperDropdown` abierta cierra solo la lista, no el diálogo. Con
  varios `SuperModal`/`SuperDrawer` apilados, Escape y la trampa de Tab solo actúan en el de
  arriba. El diálogo escucha el teclado en fase de burbuja y respeta `preventDefault()`.
- `SuperModal` y `SuperDrawer` comparten el mismo velo neutro (`scrim` en `scale`); el drawer ya
  no usa la tinta del tema Pilates.
- `SuperTabs` y `SuperSegmented` comparten el hook del indicador deslizante y la curva `slide`
  de `scale`. Mismo aspecto que en 0.14.0.
- `SuperAuthTemplate`: la tarjeta saliente es `inert` (sus campos no se enfocan) y va después
  de la activa en el DOM, así los ids repetidos entre pantallas apuntan a la activa.
- `SuperInput`, `SuperTextarea` y `SuperDropdown` usan `FieldMessage` y `describedBy`
  (en `styles/field`). `SuperInput` y `SuperTextarea` suman el `aria-describedby` que reciben
  por props en vez de pisarlo.

## 0.14.0 — 2026-11-10

- `SuperTabs`: el subrayado de la pestaña activa se desliza a la nueva al cambiar (260 ms, sin
  animación con `prefers-reduced-motion`). Mide 2px, el doble de la línea base, y la tapa.

## 0.13.0 — 2026-11-09

- `SuperIcon` con iconos propios en SVG (no Iconify): `thanos` (guantelete de armadura) y
  `superthanos` (el mismo guantelete con un destello). Trazo en `currentColor`, legibles de
  14 a 20 px. Para el rol, plan o nivel Thanos y SuperThanos en todas las apps.

## 0.12.0 — 2026-11-09

- `SuperAuthTemplate` con `screenKey` y `screenDirection`: al cambiar de pantalla (login,
  registro, recuperar) la tarjeta completa sale deslizándose y la nueva entra por el lado
  contrario. Sin animación con `prefers-reduced-motion`.

## 0.11.0 — 2026-11-09

- `SuperAuthTemplate` acepta `backdrop`: decoración propia de la app (figuras animadas de su
  temática) sobre la rejilla y los halos, detrás de todo y sin recibir clics.

## 0.10.0 — 2026-11-09

- `SuperSegmented`: el fondo de la opción activa se desliza al cambiar (260 ms, sin animación
  con `prefers-reduced-motion`). Las opciones aceptan `icon`.
- `SuperSegmented variant="icon"`: solo iconos redondos (selector de idioma con banderas); la
  activa sobre un círculo de superficie y la otra atenuada. El `label` pasa a nombre accesible.
- `SuperFlag`: bandera redonda (`co`, `us`, `gb`, `es`, `mx`, `br`), decorativa salvo con `label`.

## 0.9.1 — 2026-11-09

- `SuperPagination` en móvil (menos de 600px, también el Z Fold cerrado): flechas y resumen a
  todo el ancho y el selector de tamaño debajo. Desde `sm` sigue en una fila. Las flechas van
  primero en el orden del teclado.

## 0.9.0 — 2026-11-09

- Tema **Pilates** en `@davidyero/ui-web/themes/pilates` (`pilatesTokens`, `PILATES_FONTS_HREF`,
  `PILATES_TYPE_COLORS`), según la especificación del refactor de Agenda Pilates. Solo claro.
- Token opcional `radius.button` (por defecto, el de `md`): botones en píldora sin cambiar los
  campos. `SuperButton` lo usa.
- `SuperSegmented`: selector en píldora para 2–4 opciones, la activa en tinta, con flechas.
- `SuperDrawer`: panel lateral derecho (pantalla completa en móvil) con pie fijo; mismo foco y
  Escape que `SuperModal`.
- `SuperStepper`: − valor + para números de reglas, con texto legible ("6 h antes").
- `SuperInput` acepta `prefix` (segmento fijo, p. ej. `+57`).

## 0.8.1 — 2026-11-08

- `SuperDropdown`: la lista mide al menos lo que el botón y crece si una opción lo necesita
  (sin salirse de la pantalla). Antes "Orden: fecha" se partía en dos líneas en un botón estrecho.

## 0.8.0 — 2026-11-08

- `SuperDropdown` deja de ser el `<select>` nativo: botón con la opción elegida y una lista
  propia con los colores del tema (elegida en `primarySoft` con check, activa en
  `surfaceSunken`). Misma API: las apps no cambian código.
- Teclado y lectores de pantalla con el patrón WAI-ARIA de combobox de solo selección:
  flechas (saltan las deshabilitadas), Inicio/Fin, Enter/Espacio, Escape, Tab y búsqueda por
  letra. Se cierra con clic fuera.
- La lista va en un portal con posición fija: no la recorta un contenedor con scroll (columnas
  de filtros, hojas). Si no cabe debajo, se abre hacia arriba.

## 0.7.0 — 2026-11-08

Sin cambios visuales ni de API.

- Peers: `react` y `react-dom` pasan de `>=18` a `^18.2.0 || ^19.0.0` (los dos que se prueban).
- Herramientas a su mayor: eslint 10, `@eslint/js` 10, `eslint-plugin-react-hooks` 7, vite 8,
  `@vitejs/plugin-react` 6, vitest 5, jsdom 31, `@testing-library/jest-dom` 7, tsup 9 y
  TypeScript 6.0. Vitest transforma con Oxc (`oxc.jsx`) en vez de esbuild.
- Las reglas nuevas de react-hooks 7 pidieron tres ajustes sin cambio de comportamiento:
  `SuperAvatar` recuerda qué `src` falló en vez de reiniciar con un efecto, `SuperModal`
  actualiza su ref de `onClose` en un efecto y `SuperLoaderOverlay` reinicia el retardo en el
  cleanup.

## 0.6.1 — 2026-11-08

Sin cambios visuales.

- `scale`: nuevo `space.xxxl` (48px) y `fluidText.hero` (titular fluido de 26 a 44px).
  `SuperAuthTemplate` los usa en vez de valores literales, y pinta los chips del carrusel y su
  copia con un solo bloque.
- `SuperCheckbox` y `SuperSwitch` comparten label, input oculto y textos (`styles/choice.ts`).

## 0.6.0 — 2026-11-06

- `SuperPagination`: anterior y siguiente con un resumen entre las flechas (`summary`, lo arma
  la app) y, opcional, el selector de cuántos por página (`pageSize`, `pageSizeOptions`,
  `onPageSizeChange`). No corta la lista: eso lo hace la app.
- Iconos internos `chevronLeft` y `chevronRight`.

## 0.5.0 — 2026-11-06

- `SuperAuthTemplate`: plantilla de login y registro. Marca con su frase, el formulario sobre
  vidrio y un fondo de rejilla con dos halos en `primary` y `accent` que se mueven despacio.
  `highlights` pinta chips en carrusel (quietos y sin copia con movimiento reducido). En móvil
  va en una columna; desde `lg`, marca a la izquierda y formulario a la derecha.

## 0.4.2 — 2026-11-06

- `SuperThemeProvider`: en pantallas táctiles, todo `input`, `textarea` y `select` de la app va a
  16px, aunque no sea del design system. Evita el zoom de iOS al enfocar.

## 0.4.1 — 2026-11-06

- `SuperInput`, `SuperTextarea` y demás campos: texto a 16px en pantallas táctiles. Con 14px,
  iOS ampliaba la página al tocar un campo y la dejaba así.

## 0.4.0 — 2026-10-24

Lo que necesitó el dashboard (segunda app migrada) para quedarse sin copias locales.
Retrocompatible.

- `SuperCard`: cabecera opcional (`title`, `subtitle`, `trailing`), `minHeight` y atributos
  ARIA (`role`, `tabIndex`, `aria-*`) para cards interactivas.
- `SuperBadge`: `wrap` (texto largo en varias líneas) y `onRemove` + `removeLabel` (etiqueta
  con X para quitarla).
- `SuperButton`: variante `success` (confirmar algo positivo, mismo patrón que `danger`).
- `SuperInput`: `invalid` (sin mensaje), `mono` (importes, códigos) y `onClear` (X para
  vaciar; su etiqueta sale de `labels.clear`, opcional).
- `SuperModal`: `subtitle` bajo el título.
- `SuperProgressBar`: tono `info`.
- `SuperSkeleton`: `aspectRatio` (gana a `height`).
- `SuperTypography`: `role`, `aria-live` y `aria-label` (mensajes de estado anunciados).

## 0.3.0 — 2026-10-24

Lo que echó en falta la plantilla `template-web`. Retrocompatible.

- `SuperInput` y `SuperTextarea` reenvían `ref` al elemento nativo (enfocar el primer campo
  con error, librerías de formularios).
- `SuperThemeProvider` acepta `LinkComponent`: con él, `SuperButton href="/ruta"` navega con
  el router de la app sin recargar. Los enlaces externos y los botones inactivos siguen
  siendo `<a>` normales, y las props de estilo ya no llegan al DOM.
- Entradas nuevas para los estilos de la app: `@davidyero/ui-web/scale` (`space`,
  `breakpoints`, `media`, `textScale`, `zIndex`) y `@davidyero/ui-web/vars` (`v.primary` →
  `var(--sd-primary)`), para no redefinirlos en cada app.

## 0.2.0 — 2026-10-24

Lo que necesitó el backoffice (primera app migrada) para verse igual que antes sin dejar
copias locales. Todo es retrocompatible con la 0.1.0 salvo los cambios de aspecto marcados.

- **Tokens derivados** (opcionales; si la app no los define, caen a su equivalente):
  `accent`, `accentSoft`, `onAccent` (marca distinta del color de acción, por defecto
  `primary`…), `textSubtle` (cuarto nivel de texto, por defecto `textMuted`) y
  `surfaceField` (fondo de los campos, por defecto `surface`).
- **Token `typography`**: ajuste por variante de peso, interlineado, tracking y mayúsculas
  (el tamaño sigue fijo y nunca baja de 13px). Se escribe como `--sd-text-<variante>-*`.
- `SuperTypography` y `SuperIcon` aceptan los colores `textSubtle`, `accent` y `onAccent`.
- `SuperButton`: variante `neutral` (gris con borde, sin color de marca).
- `SuperLoader`: `layout` (`inline` · `block` · `page`) para centrarlo en un bloque o a
  media pantalla.
- `SuperTextarea`: `maxCount` (contador informativo que no corta lo escrito) y `mono`.
- `toast`: el segundo argumento acepta también opciones `{ title, durationMs, action }`;
  `action` pinta un botón dentro del toast (p. ej. «Deshacer») que lo cierra al pulsarlo.
- **Cambios de aspecto**: los campos pasan a ser bloque (ocupan su fila en un formulario),
  la etiqueta de campo usa `textBody` con peso 500, la tarjeta interactiva resalta el borde
  con `accent`, y el estado activo de switch, casilla, pestañas y el spinner usan `accent`
  (igual que antes en las apps que no lo definen).

## 0.1.0 — 2026-10-24

Primera versión. Design system web compartido por todas las webs del ecosistema.

- **Tema por variables CSS** (`--sd-*`): `SuperThemeProvider` recibe los tokens de la app
  (claro y oscuro), el modo, los textos accesibles desde su i18n y su registro de iconos.
- **21 componentes**: SuperTypography, SuperButton, SuperIcon, SuperCard, SuperBadge,
  SuperSkeleton, SuperLoader, SuperLoaderOverlay, SuperInput, SuperTextarea, SuperSwitch,
  SuperCheckbox, SuperDropdown, SuperModal, SuperTabs, SuperToast, SuperEmptyState,
  SuperAlert, SuperProgressBar, SuperAvatar, SuperBulletList y SuperTooltip.
- **Stores**: `loaderStore` (peticiones activas para el overlay global, con modo `silent`
  para polling) y `toast`.
- Entradas por subruta, sin barrels. `dist/` commiteado para instalar por git.
