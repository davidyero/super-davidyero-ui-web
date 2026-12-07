import { SuperLoader } from './chunk-YUSD5QDM.js';
import { SuperIcon } from './chunk-5FQD532Q.js';
import { useSuperTheme } from './chunk-2OYI3VCV.js';
import { space, focusVisible, transition } from './chunk-HF3T4CF3.js';
import { motion, reducedMotion, timing } from './chunk-KETZYNAG.js';
import { v } from './chunk-VQ2WXUA7.js';
import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { jsx, jsxs, Fragment } from '@emotion/react/jsx-runtime';

var SIZE = {
  sm: { height: "32px", padX: space.md, font: "13px", gap: space.xs },
  md: { height: "40px", padX: space.lg, font: "14px", gap: space.sm },
  lg: { height: "48px", padX: space.xl, font: "15px", gap: space.sm }
};
var VARIANT = {
  primary: css({
    background: v.primary,
    color: v.onPrimary,
    border: "1px solid transparent",
    '&:hover:not([aria-disabled="true"])': { background: v.primaryHover }
  }),
  secondary: css({
    background: v.primarySoft,
    color: v.primarySoftText,
    border: "1px solid transparent",
    '&:hover:not([aria-disabled="true"])': { borderColor: v.primary }
  }),
  // Gris con borde: acción secundaria sin color de marca.
  neutral: css({
    background: v.surfaceSunken,
    color: v.text,
    border: `1px solid ${v.border}`,
    '&:hover:not([aria-disabled="true"])': { borderColor: v.borderStrong }
  }),
  outline: css({
    background: "transparent",
    color: v.text,
    border: `1px solid ${v.borderStrong}`,
    '&:hover:not([aria-disabled="true"])': { background: v.surfaceSunken }
  }),
  ghost: css({
    background: "transparent",
    color: v.text,
    border: "1px solid transparent",
    '&:hover:not([aria-disabled="true"])': { background: v.surfaceSunken }
  }),
  danger: css({
    background: v.dangerSoft,
    color: v.dangerText,
    border: `1px solid ${v.danger}`,
    '&:hover:not([aria-disabled="true"])': { background: v.danger, color: v.surface }
  }),
  // Confirmar algo positivo (aprobar, marcar como hecho). Mismo patrón que danger.
  success: css({
    background: v.successSoft,
    color: v.successText,
    border: `1px solid ${v.success}`,
    '&:hover:not([aria-disabled="true"])': { background: v.success, color: v.surface }
  })
};
var base = ({ $variant, $size, $fullWidth, $iconOnly }) => {
  const s = SIZE[$size];
  return css(
    {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: s.gap,
      height: s.height,
      minWidth: $iconOnly ? s.height : void 0,
      width: $fullWidth ? "100%" : $iconOnly ? s.height : void 0,
      padding: $iconOnly ? 0 : `0 ${s.padX}`,
      borderRadius: v.radius.button,
      fontFamily: v.font.base,
      fontSize: s.font,
      fontWeight: 600,
      lineHeight: 1,
      whiteSpace: "nowrap",
      textDecoration: "none",
      cursor: "pointer",
      userSelect: "none",
      transition: `background ${transition}, border-color ${transition}, color ${transition}, opacity ${transition}, transform ${timing("instant")}`,
      "&:focus-visible": focusVisible,
      // Escala al pulsar; ni deshabilitado ni cargando.
      '&:active:not([aria-disabled="true"]):not([aria-busy="true"])': {
        transform: `scale(${motion.scale.press})`
      },
      [reducedMotion]: { "&:active": { transform: "none" } },
      '&[aria-disabled="true"]': { opacity: 0.55, cursor: "not-allowed" },
      '&[aria-busy="true"]': { cursor: "progress" }
    },
    VARIANT[$variant]
  );
};
var ButtonEl = styled.button(base);
var AnchorEl = styled("a", {
  shouldForwardProp: (prop) => prop !== "as" && !prop.startsWith("$")
})(base);
var Content = styled.span(
  ({ $hidden, $between }) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: "inherit",
    // `align="between"`: ocupa todo el botón, texto a la izquierda y flecha a la derecha.
    flex: $between ? "1 1 auto" : void 0,
    justifyContent: $between ? "space-between" : void 0,
    minWidth: 0,
    // opacity y no visibility: el texto sigue dando nombre accesible al botón
    // mientras el spinner ocupa su sitio.
    opacity: $hidden ? 0 : 1
  })
);
var Lead = styled.span({
  display: "inline-flex",
  alignItems: "center",
  gap: "inherit",
  minWidth: 0
});
var SpinnerSlot = styled.span(({ $size, $between, $withText }) => ({
  position: "absolute",
  inset: 0,
  display: "inline-flex",
  alignItems: "center",
  // Con `loadingText` y `between`, spinner y texto a la izquierda, como el contenido.
  justifyContent: $between && $withText ? "flex-start" : "center",
  gap: SIZE[$size].gap,
  padding: `0 ${SIZE[$size].padX}`,
  overflow: "hidden",
  "& > span:last-child:not(:first-child)": { overflow: "hidden", textOverflow: "ellipsis" }
}));
var ICON_PX = { sm: 16, md: 18, lg: 20 };
var SuperButton = ({
  variant = "primary",
  size = "md",
  loading = false,
  loadingText,
  align = "center",
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  iconOnly = false,
  href,
  external,
  type = "button",
  onClick,
  children,
  ...rest
}) => {
  const { LinkComponent } = useSuperTheme();
  const inactive = disabled || loading;
  const iconPx = ICON_PX[size];
  const between = align === "between" && !iconOnly;
  const styleProps = { $variant: variant, $size: size, $fullWidth: fullWidth, $iconOnly: iconOnly };
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs(Content, { $hidden: loading, $between: between, children: [
      between ? /* @__PURE__ */ jsxs(Lead, { children: [
        leftIcon ? /* @__PURE__ */ jsx(SuperIcon, { name: leftIcon, size: iconPx }) : null,
        children
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        leftIcon ? /* @__PURE__ */ jsx(SuperIcon, { name: leftIcon, size: iconPx }) : null,
        children
      ] }),
      rightIcon ? /* @__PURE__ */ jsx(SuperIcon, { name: rightIcon, size: iconPx }) : null
    ] }),
    loading ? /* @__PURE__ */ jsxs(SpinnerSlot, { $size: size, $between: between, $withText: Boolean(loadingText), children: [
      /* @__PURE__ */ jsx(SuperLoader, { size: "sm", color: "inherit", decorative: true }),
      loadingText ? /* @__PURE__ */ jsx("span", { children: loadingText }) : null
    ] }) : null
  ] });
  if (href) {
    const isExternal = external ?? /^https?:\/\//.test(href);
    const onAnchorClick = (event) => {
      if (inactive) event.preventDefault();
    };
    return /* @__PURE__ */ jsx(
      AnchorEl,
      {
        ...styleProps,
        as: !isExternal && !inactive && LinkComponent ? LinkComponent : void 0,
        href: inactive ? void 0 : href,
        target: isExternal ? "_blank" : void 0,
        rel: isExternal ? "noopener noreferrer" : void 0,
        "aria-disabled": inactive || void 0,
        "aria-busy": loading || void 0,
        "aria-label": rest["aria-label"],
        className: rest.className,
        id: rest.id,
        onClick: onAnchorClick,
        children: content
      }
    );
  }
  const onButtonClick = (event) => {
    if (inactive) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };
  return /* @__PURE__ */ jsx(
    ButtonEl,
    {
      ...rest,
      ...styleProps,
      type,
      "aria-disabled": inactive || void 0,
      "aria-busy": loading || void 0,
      onClick: onButtonClick,
      children: content
    }
  );
};

export { SuperButton };
