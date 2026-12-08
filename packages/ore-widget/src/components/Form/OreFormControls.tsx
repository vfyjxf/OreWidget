import React, { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { OreBrick, OreSurface, OreThumb, OreTrack } from '../../base';
import { OreIcon } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';

/* ==========================================================================
   OreInput & OreTextarea
   ========================================================================== */
export interface OreInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  hint?: string;
  error?: string;
  prefixIcon?: React.ReactNode;
  suffix?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
}

export const OreInput = forwardRef<HTMLInputElement, OreInputProps>(function OreInput(
  { size = 'md', label, hint, error, prefixIcon, suffix, clearable = false, onClear, value, className, id, ...rest },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hasValue = value !== undefined && String(value).length > 0;

  return (
    <div className={`ore-field${className ? ` ${className}` : ''}`}>
      {label && (
        <label htmlFor={inputId} className="ore-field__label">
          {label}
        </label>
      )}
      <div
        className={`ore-input-shell${size !== 'md' ? ` ore-input-shell--${size}` : ''}`}
        data-error={error ? 'true' : undefined}
      >
        {prefixIcon && <span style={{ display: 'inline-flex', color: 'var(--ore-muted)' }}>{prefixIcon}</span>}
        <input ref={ref} id={inputId} value={value} className="ore-input-native" {...rest} />
        {clearable && hasValue && (
          <button
            type="button"
            aria-label="Clear"
            onClick={onClear}
            style={{
              background: 'transparent',
              border: 'none',
              padding: 2,
              color: 'var(--ore-muted)',
              cursor: 'pointer',
              display: 'inline-flex',
            }}
          >
            <OreIcon name="close" size={12} />
          </button>
        )}
        {suffix}
      </div>
      {error ? (
        <span className="ore-field__error">{error}</span>
      ) : (
        hint && <span className="ore-field__hint">{hint}</span>
      )}
    </div>
  );
});

export interface OreTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const OreTextarea = forwardRef<HTMLTextAreaElement, OreTextareaProps>(function OreTextarea(
  { label, hint, error, className, id, rows = 3, ...rest },
  ref
) {
  const autoId = useId();
  const areaId = id ?? autoId;

  return (
    <div className={`ore-field${className ? ` ${className}` : ''}`}>
      {label && (
        <label htmlFor={areaId} className="ore-field__label">
          {label}
        </label>
      )}
      <div className="ore-input-shell" style={{ alignItems: 'flex-start', padding: '6px 10px' }} data-error={error ? 'true' : undefined}>
        <textarea
          ref={ref}
          id={areaId}
          rows={rows}
          className="ore-input-native"
          style={{ resize: 'vertical', padding: 0 }}
          {...rest}
        />
      </div>
      {error ? (
        <span className="ore-field__error">{error}</span>
      ) : (
        hint && <span className="ore-field__hint">{hint}</span>
      )}
    </div>
  );
});

/* ==========================================================================
   OreCheckbox
   ========================================================================== */
export interface OreCheckboxProps {
  size?: 'sm' | 'md' | 'lg';
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
}

export function OreCheckbox({
  size = 'md',
  checked: controlled,
  defaultChecked = false,
  indeterminate = false,
  onChange,
  disabled = false,
  label,
  description,
}: OreCheckboxProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const sound = useOreSound();
  const isChecked = controlled !== undefined ? controlled : internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (controlled === undefined) setInternal(next);
    sound.play(next ? 'toggleOn' : 'toggleOff');
    onChange?.(next);
  };

  const glyphSize = size === 'sm' ? 10 : size === 'lg' ? 15 : 12;

  return (
    <label className="ore-check-row" data-disabled={disabled ? 'true' : undefined}>
      <button
        type="button"
        role="checkbox"
        aria-checked={indeterminate ? 'mixed' : isChecked}
        disabled={disabled}
        onClick={toggle}
        className={`ore-checkbox${size !== 'md' ? ` ore-checkbox--${size}` : ''}`}
      >
        {indeterminate ? (
          <OreIcon name="minus" size={glyphSize} />
        ) : isChecked ? (
          <OreIcon name="check" size={glyphSize} />
        ) : null}
      </button>
      {(label || description) && (
        <span>
          {label && <span style={{ display: 'block', fontSize: 13, fontWeight: 600 }}>{label}</span>}
          {description && (
            <span style={{ display: 'block', fontSize: 11.5, color: 'var(--ore-muted)' }}>{description}</span>
          )}
        </span>
      )}
    </label>
  );
}

/* ==========================================================================
   OreRadioGroup (Inline rows OR Selectable OreUI Cards)
   ========================================================================== */
export interface OreRadioOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface OreRadioGroupProps<T extends string = string> {
  options: OreRadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: 'list' | 'cards';
  direction?: 'vertical' | 'horizontal';
  label?: string;
}

export function OreRadioGroup<T extends string = string>({
  options,
  value,
  onChange,
  variant = 'list',
  direction = 'vertical',
  label,
}: OreRadioGroupProps<T>) {
  const sound = useOreSound();

  return (
    <div role="radiogroup" aria-label={label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {label && <div className="ore-field__label">{label}</div>}
      <div
        style={{
          display: 'flex',
          flexDirection: direction === 'horizontal' ? 'row' : 'column',
          flexWrap: direction === 'horizontal' ? 'wrap' : undefined,
          gap: 8,
        }}
      >
        {options.map((opt) => {
          const checked = opt.value === value;
          const select = () => {
            if (opt.disabled || checked) return;
            sound.play('click');
            onChange(opt.value);
          };

          if (variant === 'cards') {
            return (
              <OreSurface
                key={opt.value}
                variant="card"
                padding="sm"
                interactive={!opt.disabled}
                selected={checked}
                role="radio"
                aria-checked={checked}
                tabIndex={opt.disabled ? -1 : 0}
                onClick={select}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    select();
                  }
                }}
                style={{
                  flex: direction === 'horizontal' ? '1 1 150px' : undefined,
                  opacity: opt.disabled ? 0.45 : 1,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {opt.icon}
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{opt.label}</div>
                    {opt.description && (
                      <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginTop: 2 }}>{opt.description}</div>
                    )}
                  </div>
                  <span className="ore-checkbox" aria-checked={checked} style={{ pointerEvents: 'none' }}>
                    {checked && <span className="ore-radio-dot" />}
                  </span>
                </div>
              </OreSurface>
            );
          }

          return (
            <label
              key={opt.value}
              className="ore-check-row"
              data-disabled={opt.disabled ? 'true' : undefined}
              onClick={select}
            >
              <button
                type="button"
                role="radio"
                aria-checked={checked}
                disabled={opt.disabled}
                className="ore-checkbox"
              >
                {checked && <span className="ore-radio-dot" />}
              </button>
              <span>
                <span style={{ display: 'block', fontSize: 13, fontWeight: 600 }}>{opt.label}</span>
                {opt.description && (
                  <span style={{ display: 'block', fontSize: 11.5, color: 'var(--ore-muted)' }}>
                    {opt.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   OreSlider (sm / md / lg · semantic tones · discrete blocks mode · optional ± steppers)
   ========================================================================== */
export type OreSliderSize = 'sm' | 'md' | 'lg';
export type OreSliderTone = 'primary' | 'accent' | 'realms' | 'gold' | 'danger';
export type OreSliderVariant = 'default' | 'blocks';

const SLIDER_THUMB_W: Record<OreSliderSize, number> = { sm: 22, md: 28, lg: 34 };

const BLOCK_TONE_VARS: Record<OreSliderTone, { fill: string; rim: string }> = {
  primary: { fill: 'var(--ore-b-primary-face)', rim: 'var(--ore-b-primary-rim)' },
  accent: { fill: 'var(--ore-b-accent-face)', rim: 'var(--ore-b-accent-rim)' },
  realms: { fill: 'var(--ore-b-realms-face)', rim: 'var(--ore-b-realms-rim)' },
  gold: { fill: 'var(--ore-b-gold-face)', rim: 'var(--ore-b-gold-rim)' },
  danger: { fill: 'var(--ore-b-danger-face)', rim: 'var(--ore-b-danger-rim)' },
};

export interface OreSliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  size?: OreSliderSize;
  tone?: OreSliderTone;
  /** 'default' = continuous filled channel; 'blocks' = discrete pixel block steps */
  variant?: OreSliderVariant;
  /** Renders crisp [-] and [+] stepper OreBricks flanking the slider track */
  showSteppers?: boolean;
  label?: string;
  formatValue?: (value: number) => string;
  showTicks?: boolean;
  disabled?: boolean;
}

export function OreSlider({
  value: controlled,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  size = 'md',
  tone = 'primary',
  variant = 'default',
  showSteppers = false,
  label,
  formatValue = (v) => String(v),
  showTicks = true,
  disabled = false,
}: OreSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const sound = useOreSound();
  const val = controlled !== undefined ? controlled : internal;
  const pct = max === min ? 0 : Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100));
  const stepCount = step > 0 ? Math.floor((max - min) / step) : 0;
  const thumbW = SLIDER_THUMB_W[size];
  const halfThumb = thumbW / 2;
  const blockCount = variant === 'blocks' ? Math.min(16, Math.max(2, stepCount || 8)) : 0;
  const filledBlocks = blockCount > 0 ? Math.round((pct / 100) * blockCount) : 0;

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    if (controlled === undefined) setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <div
      className={`ore-slider ore-slider--${size} ore-slider--${tone}`}
      style={{ opacity: disabled ? 0.45 : 1 }}
    >
      {label && (
        <div className="ore-slider__header">
          <span className="ore-field__label">{label}</span>
          <span
            className="ore-slider__value"
            style={{
              fontSize: size === 'sm' ? 11 : 12,
              padding: size === 'sm' ? '1px 6px' : '2px 8px',
            }}
          >
            {formatValue(val)}
          </span>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {showSteppers && (
          <OreBrick
            as="button"
            iconOnly
            size={size === 'lg' ? 'md' : 'xs'}
            tone="neutral"
            interactive
            disabled={disabled || val <= min}
            aria-label={`Decrease ${label ?? 'value'}`}
            onClick={() => {
              sound.play('click');
              commit(val - step);
            }}
          >
            <OreIcon name="minus" size={size === 'lg' ? 14 : 11} />
          </OreBrick>
        )}

        <div className="ore-slider__wrap" style={{ flex: 1 }}>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={val}
            disabled={disabled}
            aria-label={label ?? 'Slider'}
            className="ore-slider__native"
            onChange={(e) => commit(Number(e.target.value))}
          />
          <div className="ore-slider__track">
            {variant === 'blocks' ? (
              <div
                className="ore-slider__step-blocks"
                aria-hidden="true"
                style={
                  {
                    '--_step-fill': BLOCK_TONE_VARS[tone].fill,
                    '--_step-rim': BLOCK_TONE_VARS[tone].rim,
                  } as React.CSSProperties
                }
              >
                {Array.from({ length: blockCount }, (_, i) => (
                  <span
                    key={i}
                    className="ore-slider__step-block"
                    data-filled={i < filledBlocks ? 'true' : undefined}
                  />
                ))}
              </div>
            ) : (
              <div
                className="ore-slider__fill"
                style={{
                  width: pct <= 0 ? '0px' : `calc(${halfThumb}px + (100% - ${thumbW}px) * ${pct / 100})`,
                  borderRightWidth: pct <= 0 || pct >= 100 ? 0 : 2,
                }}
              />
            )}

            {variant === 'default' && showTicks && stepCount > 1 && stepCount <= 16 && (
              <div className="ore-slider__ticks" aria-hidden="true">
                {Array.from({ length: stepCount + 1 }, (_, i) => (
                  <span key={i} className="ore-slider__tick" />
                ))}
              </div>
            )}
            <OreThumb
              ridges={size === 'sm' ? 1 : 2}
              className="ore-slider__thumb"
              style={{ left: `calc(${halfThumb}px + (100% - ${thumbW}px) * ${pct / 100})` }}
            />
          </div>
        </div>

        {showSteppers && (
          <OreBrick
            as="button"
            iconOnly
            size={size === 'lg' ? 'md' : 'xs'}
            tone="neutral"
            interactive
            disabled={disabled || val >= max}
            aria-label={`Increase ${label ?? 'value'}`}
            onClick={() => {
              sound.play('click');
              commit(val + step);
            }}
          >
            <OreIcon name="plus" size={size === 'lg' ? 14 : 11} />
          </OreBrick>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   OreRangeSlider (Dual-Thumb Min-Max OreUI Range Slider)
   ========================================================================== */
export interface OreRangeSliderProps {
  value?: [number, number];
  defaultValue?: [number, number];
  min?: number;
  max?: number;
  step?: number;
  minGap?: number;
  onChange?: (range: [number, number]) => void;
  size?: OreSliderSize;
  tone?: OreSliderTone;
  label?: string;
  formatValue?: (range: [number, number]) => string;
  disabled?: boolean;
}

export function OreRangeSlider({
  value: controlled,
  defaultValue = [20, 80],
  min = 0,
  max = 100,
  step = 1,
  minGap = 1,
  onChange,
  size = 'md',
  tone = 'primary',
  label,
  formatValue = ([a, b]) => `${a} .. ${b}`,
  disabled = false,
}: OreRangeSliderProps) {
  const [internal, setInternal] = useState<[number, number]>(defaultValue);
  const [low, high] = controlled ?? internal;
  const span = max - min || 1;
  const pLow = Math.min(100, Math.max(0, ((low - min) / span) * 100));
  const pHigh = Math.min(100, Math.max(0, ((high - min) / span) * 100));
  const thumbW = SLIDER_THUMB_W[size];
  const half = thumbW / 2;

  const update = (nextLow: number, nextHigh: number) => {
    const pair: [number, number] = [nextLow, nextHigh];
    if (controlled === undefined) setInternal(pair);
    onChange?.(pair);
  };

  return (
    <div
      className={`ore-slider ore-slider--${size} ore-slider--${tone}`}
      style={{ opacity: disabled ? 0.45 : 1 }}
    >
      {label && (
        <div className="ore-slider__header">
          <span className="ore-field__label">{label}</span>
          <span
            className="ore-slider__value"
            style={{
              fontSize: 12,
              padding: '2px 8px',
            }}
          >
            {formatValue([low, high])}
          </span>
        </div>
      )}

      <div className="ore-slider__wrap">
        <div className="ore-slider__track">
          <div
            className="ore-slider__fill"
            style={{
              left: `calc(${half}px + (100% - ${thumbW}px) * ${pLow / 100})`,
              width: `calc((100% - ${thumbW}px) * ${Math.max(0, pHigh - pLow) / 100})`,
              borderRightWidth: 0,
            }}
          />
          <OreThumb
            ridges={size === 'sm' ? 1 : 2}
            className="ore-slider__thumb"
            style={{ left: `calc(${half}px + (100% - ${thumbW}px) * ${pLow / 100})` }}
          />
          <OreThumb
            ridges={size === 'sm' ? 1 : 2}
            className="ore-slider__thumb"
            style={{ left: `calc(${half}px + (100% - ${thumbW}px) * ${pHigh / 100})` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={low}
          disabled={disabled}
          aria-label={`${label ?? 'Range'} minimum`}
          className="ore-slider__native"
          style={{ clipPath: `inset(0 ${100 - (pLow + pHigh) / 2}% 0 0)` }}
          onChange={(e) => update(Math.min(Number(e.target.value), high - minGap), high)}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={high}
          disabled={disabled}
          aria-label={`${label ?? 'Range'} maximum`}
          className="ore-slider__native"
          style={{ clipPath: `inset(0 0 0 ${(pLow + pHigh) / 2}%)` }}
          onChange={(e) => update(low, Math.max(Number(e.target.value), low + minGap))}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
   OreCounterStepper (Bedrock [-] [ 16 ] [+] Numeric Counter Control)
   ========================================================================== */
export interface OreCounterStepperProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  size?: 'sm' | 'md';
  label?: string;
  onChange?: (value: number) => void;
  disabled?: boolean;
}

export function OreCounterStepper({
  value: controlled,
  defaultValue = 1,
  min = 0,
  max = 100,
  step = 1,
  suffix = '',
  size = 'md',
  label,
  onChange,
  disabled = false,
}: OreCounterStepperProps) {
  const [internal, setInternal] = useState(defaultValue);
  const sound = useOreSound();
  const val = controlled !== undefined ? controlled : internal;

  const set = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    if (controlled === undefined) setInternal(clamped);
    sound.play('click');
    onChange?.(clamped);
  };

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: 6 }}>
      {label && <span className="ore-field__label">{label}</span>}
      <div className="ore-joined" style={{ alignItems: 'stretch' }}>
        <OreBrick
          as="button"
          iconOnly
          size={size}
          tone="neutral"
          interactive
          disabled={disabled || val <= min}
          aria-label="Decrease"
          onClick={() => set(val - step)}
        >
          <OreIcon name="minus" size={size === 'sm' ? 11 : 13} />
        </OreBrick>
        <div
          style={{
            minWidth: size === 'sm' ? 54 : 68,
            padding: '0 10px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: size === 'sm' ? 12 : 13,
            fontWeight: 700,
            background: 'var(--ore-input-bg)',
            border: '2px solid var(--ore-ctrl-border)',
            boxShadow: 'inset 0 2px 0 var(--ore-input-top-sh)',
            color: 'var(--ore-ink)',
            whiteSpace: 'nowrap',
          }}
        >
          {val}
          {suffix}
        </div>
        <OreBrick
          as="button"
          iconOnly
          size={size}
          tone="neutral"
          interactive
          disabled={disabled || val >= max}
          aria-label="Increase"
          onClick={() => set(val + step)}
        >
          <OreIcon name="plus" size={size === 'sm' ? 11 : 13} />
        </OreBrick>
      </div>
    </div>
  );
}

/* ==========================================================================
   OreSelect (Bevelled OreBrick trigger + OreSurface dropdown menu)
   ========================================================================== */
export interface OreSelectOption<T extends string = string> {
  value: T;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  right?: React.ReactNode;
  searchText?: string;
  disabled?: boolean;
}

export interface OreSelectProps<T extends string = string> {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  options: OreSelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  /** Enable inline search filter input at top of dropdown menu */
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Custom option matcher (e.g. pinyin / fuzzy). Falls back to case-insensitive substring match. */
  filterOption?: (query: string, option: OreSelectOption<T>) => boolean;
  /** Render menu via document.body portal to prevent overflow clipping (default true) */
  portal?: boolean;
  /** Minimum dropdown menu width in px (menu grows beyond trigger width if needed) */
  minMenuWidth?: number;
  /** Horizontal alignment when menu is wider than trigger */
  align?: 'left' | 'right';
  /** Hide current option icon inside trigger button (still shown inside menu) */
  hideTriggerIcon?: boolean;
  className?: string;
  ariaLabel?: string;
}

interface SelectMenuPos {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
  maxListHeight: number;
  placement: 'bottom' | 'top';
}

function defaultFilterSelectOption<T extends string>(query: string, option: OreSelectOption<T>): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    option.label.toLowerCase().includes(q) ||
    (option.description?.toLowerCase().includes(q) ?? false) ||
    (option.searchText?.toLowerCase().includes(q) ?? false)
  );
}

export function OreSelect<T extends string = string>({
  size = 'md',
  options,
  value,
  onChange,
  label,
  placeholder = 'Select...',
  disabled = false,
  searchable = false,
  searchPlaceholder = 'Search...',
  emptyText = 'No matches',
  filterOption,
  portal = true,
  minMenuWidth,
  align = 'left',
  hideTriggerIcon = false,
  className,
  ariaLabel,
}: OreSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const [menuPos, setMenuPos] = useState<SelectMenuPos | null>(null);

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const latestOptionsRef = useRef(options);
  const latestValueRef = useRef(value);
  latestOptionsRef.current = options;
  latestValueRef.current = value;
  const sound = useOreSound();

  const current = useMemo(() => options.find((o) => o.value === value), [options, value]);

  const filtered = useMemo(() => {
    if (!searchable || !query.trim()) return options;
    return options.filter((opt) =>
      filterOption ? filterOption(query, opt) : defaultFilterSelectOption(query, opt)
    );
  }, [options, searchable, query, filterOption]);

  const findNextEnabled = useCallback(
    (startIdx: number, step: 1 | -1): number => {
      if (filtered.length === 0) return -1;
      let idx = startIdx;
      while (idx >= 0 && idx < filtered.length) {
        if (!filtered[idx]?.disabled) return idx;
        idx += step;
      }
      return -1;
    },
    [filtered]
  );

  const updateMenuPosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const baseWidth = rect.width > 0 ? rect.width : 200;
    const desiredWidth = minMenuWidth ? Math.max(baseWidth, minMenuWidth) : baseWidth;
    const width = Math.min(Math.max(120, vw - 16), desiredWidth);

    let left = align === 'right' ? rect.right - width : rect.left;
    left = Math.max(8, Math.min(left, vw - width - 8));

    const searchHeaderHeight = searchable ? 44 : 8;
    const spaceBelow = vh - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    const openUp = spaceBelow < 210 && spaceAbove > spaceBelow;
    const available = openUp ? spaceAbove : spaceBelow;
    const maxListHeight = Math.max(96, Math.min(272, available - searchHeaderHeight));

    if (openUp) {
      setMenuPos({
        bottom: Math.max(8, vh - rect.top + 4),
        left,
        width,
        maxListHeight,
        placement: 'top',
      });
    } else {
      setMenuPos({
        top: rect.bottom + 4,
        left,
        width,
        maxListHeight,
        placement: 'bottom',
      });
    }
  }, [minMenuWidth, align, searchable]);

  useLayoutEffect(() => {
    if (!open || !portal) return;
    updateMenuPosition();
    const onResize = () => updateMenuPosition();
    const onScroll = (event: Event) => {
      if (menuRef.current && event.target instanceof Node && menuRef.current.contains(event.target)) {
        return;
      }
      updateMenuPosition();
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [open, portal, updateMenuPosition]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const opts = latestOptionsRef.current;
    const curVal = latestValueRef.current;
    const selectedIdx = opts.findIndex((o) => o.value === curVal && !o.disabled);
    const firstEnabled = opts.findIndex((o) => !o.disabled);
    setHighlighted(selectedIdx >= 0 ? selectedIdx : Math.max(0, firstEnabled));

    const focusTimer = searchable ? window.setTimeout(() => searchRef.current?.focus(), 0) : null;

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey, true);
    return () => {
      if (focusTimer !== null) window.clearTimeout(focusTimer);
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open, searchable]);

  useEffect(() => {
    const firstEnabled = filtered.findIndex((o) => !o.disabled);
    setHighlighted(firstEnabled >= 0 ? firstEnabled : 0);
  }, [query, filtered.length]);

  useEffect(() => {
    if (!open) return;
    const el = menuRef.current?.querySelector<HTMLElement>('[data-highlighted="true"]');
    el?.scrollIntoView?.({ block: 'nearest' });
  }, [open, highlighted]);

  const selectOption = (opt: OreSelectOption<T>) => {
    if (opt.disabled) return;
    sound.play('click');
    onChange(opt.value);
    setOpen(false);
  };

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlighted((i) => {
        const next = findNextEnabled(i + 1, 1);
        return next >= 0 ? next : i;
      });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlighted((i) => {
        const prev = findNextEnabled(i - 1, -1);
        return prev >= 0 ? prev : i;
      });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const picked = filtered[highlighted];
      if (picked && !picked.disabled) selectOption(picked);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
    }
  };

  const menuBody = (
    <>
      {searchable && (
        <div className="ore-select__search">
          <OreIcon name="search" size={12} />
          <input
            ref={searchRef}
            type="text"
            value={query}
            placeholder={searchPlaceholder}
            className="ore-select__search-input"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleListKeyDown}
          />
          {query && (
            <button
              type="button"
              className="ore-select__clear"
              aria-label="Clear search"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setQuery('');
                searchRef.current?.focus();
              }}
            >
              <OreIcon name="close" size={10} />
            </button>
          )}
        </div>
      )}

      <div
        className="ore-select__list"
        style={portal && menuPos ? { maxHeight: menuPos.maxListHeight } : undefined}
      >
        {filtered.length === 0 ? (
          <div className="ore-select__empty">{emptyText}</div>
        ) : (
          filtered.map((opt, idx) => {
            const selected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={selected}
                disabled={opt.disabled}
                data-selected={selected ? 'true' : undefined}
                data-highlighted={highlighted === idx ? 'true' : undefined}
                className="ore-select__option"
                onMouseEnter={() => setHighlighted(idx)}
                onClick={() => selectOption(opt)}
              >
                <span className="ore-select__opt-main">
                  {opt.icon && <span className="ore-select__opt-icon">{opt.icon}</span>}
                  <span className="ore-select__opt-text">
                    <span className="ore-select__opt-label">{opt.label}</span>
                    {opt.description && <span className="ore-select__opt-desc">{opt.description}</span>}
                  </span>
                </span>
                <span className="ore-select__opt-tail">
                  {opt.right}
                  {selected && <OreIcon name="check" size={12} />}
                </span>
              </button>
            );
          })
        )}
      </div>
    </>
  );

  const portalMenu =
    open && portal && menuPos ? (
      <div
        ref={menuRef}
        role="listbox"
        data-placement={menuPos.placement}
        className="ore-root ore-select__portal"
        style={{
          top: menuPos.top,
          bottom: menuPos.bottom,
          left: menuPos.left,
          width: menuPos.width,
        }}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {menuBody}
      </div>
    ) : null;

  const showTriggerIcon = !hideTriggerIcon && Boolean(current?.icon);

  return (
    <div className={`ore-field${className ? ` ${className}` : ''}`} ref={wrapRef}>
      {label && <span className="ore-field__label">{label}</span>}
      <div className="ore-select" ref={triggerRef}>
        <OreBrick
          as="button"
          tone="neutral"
          size={size}
          fullWidth
          interactive
          disabled={disabled}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          capStyle={{
            justifyContent: 'space-between',
            gap: 6,
            ...(size === 'xs' ? { paddingInline: 6 } : {}),
            ...(showTriggerIcon ? { paddingBlock: 2 } : {}),
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (disabled) return;
            sound.play('click');
            setOpen((v) => !v);
          }}
          onKeyDown={(e) => {
            if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
              e.preventDefault();
              if (!disabled) setOpen(true);
              return;
            }
            if (open && !searchable) {
              handleListKeyDown(e);
            }
          }}
        >
          <span className="ore-select__trigger-content">
            {showTriggerIcon && <span className="ore-select__opt-icon">{current?.icon}</span>}
            <span className="ore-select__trigger-label">{current?.label ?? placeholder}</span>
          </span>
          <OreIcon name={open ? 'chevron-up' : 'chevron-down'} size={size === 'xs' ? 12 : 14} />
        </OreBrick>

        {open && !portal && (
          <div
            ref={menuRef}
            role="listbox"
            className="ore-select__menu ore-select__menu--paneled"
            style={{
              ...(minMenuWidth ? { minWidth: minMenuWidth } : {}),
              ...(align === 'right' ? { left: 'auto', right: 0 } : {}),
            }}
          >
            {menuBody}
          </div>
        )}

        {portalMenu && (typeof document !== 'undefined' ? createPortal(portalMenu, document.body) : portalMenu)}
      </div>
    </div>
  );
}
