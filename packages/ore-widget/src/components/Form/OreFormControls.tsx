import React, { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { OreBrick, OreSurface, OreThumb, OreTrack } from '../../base';
import { OreIcon } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';

/* ==========================================================================
   OreInput & OreTextarea
   ========================================================================== */
export interface OreInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  prefixIcon?: React.ReactNode;
  suffix?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
}

export const OreInput = forwardRef<HTMLInputElement, OreInputProps>(function OreInput(
  { label, hint, error, prefixIcon, suffix, clearable = false, onClear, value, className, id, ...rest },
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
      <div className="ore-input-shell" data-error={error ? 'true' : undefined}>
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
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  description?: string;
}

export function OreCheckbox({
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

  return (
    <label className="ore-check-row" data-disabled={disabled ? 'true' : undefined}>
      <button
        type="button"
        role="checkbox"
        aria-checked={indeterminate ? 'mixed' : isChecked}
        disabled={disabled}
        onClick={toggle}
        className="ore-checkbox"
      >
        {indeterminate ? (
          <OreIcon name="minus" size={12} />
        ) : isChecked ? (
          <OreIcon name="check" size={12} />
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
   OreSlider (Stepped OreTrack + OreThumb with vertical grip ridge!)
   ========================================================================== */
export interface OreSliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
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
  label,
  formatValue = (v) => String(v),
  showTicks = true,
  disabled = false,
}: OreSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const val = controlled !== undefined ? controlled : internal;
  const pct = max === min ? 0 : Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100));
  const stepCount = step > 0 ? Math.floor((max - min) / step) : 0;

  return (
    <div className="ore-slider" style={{ opacity: disabled ? 0.45 : 1 }}>
      {label && (
        <div className="ore-slider__header">
          <span className="ore-field__label">{label}</span>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              padding: '2px 8px',
              background: 'var(--ore-bg-inset)',
              border: '2px solid var(--ore-outer-frame)',
              color: 'var(--ore-led-on)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {formatValue(val)}
          </span>
        </div>
      )}
      <div className="ore-slider__wrap">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={val}
          disabled={disabled}
          aria-label={label ?? 'Slider'}
          className="ore-slider__native"
          onChange={(e) => {
            const next = Number(e.target.value);
            if (controlled === undefined) setInternal(next);
            onChange?.(next);
          }}
        />
        <div className="ore-slider__track">
          <div className="ore-slider__fill" style={{ width: `${pct}%` }} />
          {showTicks && stepCount > 1 && stepCount <= 16 && (
            <div className="ore-slider__ticks" aria-hidden="true">
              {Array.from({ length: stepCount + 1 }, (_, i) => (
                <span key={i} className="ore-slider__tick" />
              ))}
            </div>
          )}
          <OreThumb
            ridges={1}
            className="ore-slider__thumb"
            style={{ left: `calc(10px + (100% - 20px) * ${pct / 100})` }}
          />
        </div>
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
  disabled?: boolean;
}

export interface OreSelectProps<T extends string = string> {
  options: OreSelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}

export function OreSelect<T extends string = string>({
  options,
  value,
  onChange,
  label,
  placeholder = 'Select...',
  disabled = false,
}: OreSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const sound = useOreSound();

  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="ore-field" ref={wrapRef}>
      {label && <span className="ore-field__label">{label}</span>}
      <div className="ore-select">
        <OreBrick
          as="button"
          tone="neutral"
          fullWidth
          interactive
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          capStyle={{ justifyContent: 'space-between' }}
          onClick={() => {
            if (disabled) return;
            sound.play('click');
            setOpen((v) => !v);
          }}
        >
          <span>{current?.label ?? placeholder}</span>
          <OreIcon name={open ? 'chevron-up' : 'chevron-down'} size={14} />
        </OreBrick>

        {open && (
          <div role="listbox" className="ore-select__menu">
            {options.map((opt, idx) => {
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
                  onClick={() => {
                    if (opt.disabled) return;
                    sound.play('click');
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <span>
                    <span style={{ display: 'block' }}>{opt.label}</span>
                    {opt.description && (
                      <span style={{ display: 'block', fontSize: 11, color: 'var(--ore-muted)' }}>
                        {opt.description}
                      </span>
                    )}
                  </span>
                  {selected && <OreIcon name="check" size={12} />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
