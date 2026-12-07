import { useRef, type KeyboardEvent, type ReactElement } from 'react';
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator';
import { Option, Thumb, Track } from './SuperSegmented.styles';
import type { SuperSegmentedProps } from './SuperSegmented.types';

/**
 * Selector segmentado en píldora para 2–4 opciones excluyentes. El fondo de la
 * activa se desliza al cambiar. Variante `icon` para banderas de idioma.
 * Flechas, Inicio y Fin mueven la selección (patrón ARIA de tabs).
 */
export const SuperSegmented = <TValue extends string = string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
  variant = 'default',
  fullWidth = false,
  shape = 'pill',
  className,
}: SuperSegmentedProps<TValue>): ReactElement => {
  const refs = useRef(new Map<TValue, HTMLButtonElement>());
  const enabled = options.filter((option) => !option.disabled);
  const {
    containerRef: trackRef,
    box,
    animate,
  } = useSlidingIndicator<HTMLDivElement>(
    () => refs.current.get(value),
    [value, options, size, fullWidth],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const index = enabled.findIndex((option) => option.value === value);
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % enabled.length,
      ArrowLeft: (index - 1 + enabled.length) % enabled.length,
      Home: 0,
      End: enabled.length - 1,
    };
    const target = enabled[keys[event.key] ?? -1];
    if (!target) return;
    event.preventDefault();
    onChange(target.value);
    refs.current.get(target.value)?.focus();
  };

  return (
    <Track
      ref={trackRef}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      $fullWidth={fullWidth}
      $variant={variant}
      $shape={shape}
      className={className}
    >
      {box && (
        <Thumb
          aria-hidden
          $variant={variant}
          $shape={shape}
          $animate={animate}
          style={{
            width: box.width,
            height: box.height,
            transform: `translate(${box.x}px, ${box.y}px)`,
          }}
        />
      )}
      {options.map((option) => {
        const active = option.value === value;
        const iconOnly = variant === 'icon' && option.icon !== undefined;
        return (
          <Option
            key={option.value}
            ref={(el) => {
              if (el) refs.current.set(option.value, el);
              else refs.current.delete(option.value);
            }}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={iconOnly ? option.label : undefined}
            title={iconOnly ? option.label : undefined}
            tabIndex={active ? 0 : -1}
            disabled={option.disabled}
            $active={active}
            $size={size}
            $fullWidth={fullWidth}
            $variant={variant}
            $shape={shape}
            onClick={() => onChange(option.value)}
          >
            {option.icon}
            {!iconOnly && option.label}
          </Option>
        );
      })}
    </Track>
  );
};

export type { SuperSegmentedProps, SuperSegmentedOption } from './SuperSegmented.types';
