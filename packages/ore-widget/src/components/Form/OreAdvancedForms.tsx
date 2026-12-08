import React, { forwardRef, useEffect, useId, useRef, useState } from 'react';
import { OreBrick, OreSurface } from '../../base';
import { OreIcon } from '../../icons';
import { OreBadge } from '../Feedback/OreFeedback';
import { useOreSound } from '../../audio/OreSoundProvider';

/* ==========================================================================
   1. OreCommandInput (Minecraft Slash Command Input with Autocomplete)
   ========================================================================== */
export interface OreCommandInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (command: string) => void;
  suggestions?: string[];
  prefix?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}

const DEFAULT_COMMANDS = [
  '/gamemode survival @s',
  '/gamemode creative @s',
  '/time set day',
  '/time set midnight',
  '/weather clear',
  '/give @s minecraft:diamond_sword 1',
  '/tp @s 0 80 0',
  '/locate structure stronghold',
];

export function OreCommandInput({
  value: controlled,
  defaultValue = '',
  onChange,
  onSubmit,
  suggestions = DEFAULT_COMMANDS,
  prefix = '/',
  size = 'md',
  label,
  placeholder = 'Type a command (e.g. /gamemode)...',
  disabled = false,
}: OreCommandInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const sound = useOreSound();
  const val = controlled !== undefined ? controlled : internal;

  const setVal = (next: string) => {
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
  };

  const filtered = suggestions.filter((s) =>
    val.trim().length === 0 ? true : s.toLowerCase().includes(val.toLowerCase())
  );

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  return (
    <div className="ore-field" ref={wrapRef} style={{ position: 'relative' }}>
      {label && <span className="ore-field__label">{label}</span>}
      <div className={`ore-input-shell${size !== 'md' ? ` ore-input-shell--${size}` : ''}`} style={{ paddingLeft: 0 }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'stretch',
            minWidth: size === 'sm' ? 26 : size === 'lg' ? 38 : 32,
            background: 'var(--ore-bg-header)',
            borderRight: '2px solid var(--ore-outer-frame)',
            fontFamily: 'var(--ore-font-mono)',
            fontWeight: 700,
            fontSize: size === 'sm' ? 12 : 13,
            color: 'var(--ore-led-on)',
          }}
        >
          {prefix}
        </span>
        <input
          type="text"
          value={val}
          disabled={disabled}
          placeholder={placeholder}
          className="ore-input-native"
          style={{ fontFamily: 'var(--ore-font-mono)', fontSize: size === 'sm' ? 11.5 : 12.5 }}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setVal(e.target.value);
            setOpen(true);
            setHi(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && filtered.length) {
              e.preventDefault();
              setHi((i) => (i + 1) % filtered.length);
            } else if (e.key === 'ArrowUp' && filtered.length) {
              e.preventDefault();
              setHi((i) => (i - 1 + filtered.length) % filtered.length);
            } else if (e.key === 'Tab' && open && filtered[hi]) {
              e.preventDefault();
              setVal(filtered[hi]);
              sound.play('tab');
            } else if (e.key === 'Enter') {
              e.preventDefault();
              if (open && filtered[hi] && val !== filtered[hi]) {
                setVal(filtered[hi]);
                setOpen(false);
                sound.play('click');
              } else {
                setOpen(false);
                sound.play('success');
                onSubmit?.(val);
              }
            } else if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
        />
        {onSubmit && (
          <OreBrick
            as="button"
            size="xs"
            tone="primary"
            lip="none"
            interactive
            disabled={disabled || !val.trim()}
            onClick={() => {
              setOpen(false);
              sound.play('success');
              onSubmit(val);
            }}
          >
            Run
          </OreBrick>
        )}
      </div>

      {open && filtered.length > 0 && (
        <div role="listbox" className="ore-select__menu" style={{ maxHeight: 170 }}>
          {filtered.slice(0, 6).map((cmd, idx) => (
            <button
              key={cmd}
              type="button"
              role="option"
              aria-selected={idx === hi}
              data-highlighted={idx === hi ? 'true' : undefined}
              className="ore-select__option"
              style={{ fontFamily: 'var(--ore-font-mono)', fontSize: 12 }}
              onMouseEnter={() => setHi(idx)}
              onClick={() => {
                setVal(cmd);
                setOpen(false);
                sound.play('click');
              }}
            >
              <span>{cmd}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   2. OreNumberInput (Decimal Draft Numeric Input with Optional Spin Bricks)
   ========================================================================== */
export interface OreNumberInputBaseProps {
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  allowNegative?: boolean;
  /** Legacy shorthand text suffix (equivalent to suffix) */
  unit?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  /** Show fused vertical ▲ / ▼ spin bricks on the right (default true) */
  controls?: boolean;
  clearable?: boolean;
  size?: 'sm' | 'md' | 'lg';
  align?: 'left' | 'right';
  label?: string;
  placeholder?: string;
  invalid?: boolean;
  highlighted?: boolean;
  selectOnFocus?: boolean;
  disabled?: boolean;
  id?: string;
  ariaLabel?: string;
  className?: string;
}

export interface OreNumberInputStrictProps extends OreNumberInputBaseProps {
  allowEmpty?: false;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
}

export interface OreNumberInputNullableProps extends OreNumberInputBaseProps {
  allowEmpty: true;
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | undefined) => void;
}

export type OreNumberInputProps = OreNumberInputStrictProps | OreNumberInputNullableProps;

export function formatOreNumericDraft(value: number | null | undefined, precision?: number): string {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '';
  if (precision === undefined) return String(value);
  const factor = 10 ** precision;
  return String(Math.round(value * factor) / factor);
}

export function clampAndRoundOreNumber(
  raw: number,
  options: { min?: number; max?: number; precision?: number }
): number {
  let next = raw;
  if (options.min !== undefined) next = Math.max(options.min, next);
  if (options.max !== undefined) next = Math.min(options.max, next);
  if (options.precision !== undefined) {
    const factor = 10 ** options.precision;
    next = Math.round(next * factor) / factor;
  }
  return Object.is(next, -0) ? 0 : next;
}

const OreNumberInputInner = forwardRef<HTMLInputElement, OreNumberInputProps>(function OreNumberInput(props, ref) {
  const {
    min,
    max,
    step = 1,
    precision,
    allowNegative,
    unit,
    prefix,
    suffix,
    controls = true,
    clearable = false,
    size = 'md',
    align = 'left',
    label,
    placeholder,
    invalid = false,
    highlighted = false,
    selectOnFocus = false,
    disabled = false,
    id: providedId,
    ariaLabel,
    className,
    allowEmpty = false,
    value: controlled,
    defaultValue,
    onChange,
  } = props;

  const effectiveMin = min ?? (controls && !allowEmpty ? -99999 : undefined);
  const effectiveMax = max ?? (controls && !allowEmpty ? 99999 : undefined);
  const allowNeg = allowNegative ?? (effectiveMin === undefined || effectiveMin < 0);

  const initialVal: number | undefined = allowEmpty
    ? typeof defaultValue === 'number' && Number.isFinite(defaultValue)
      ? defaultValue
      : undefined
    : typeof defaultValue === 'number' && Number.isFinite(defaultValue)
      ? defaultValue
      : 0;

  const [internal, setInternal] = useState<number | undefined>(initialVal);
  const isControlled = Object.prototype.hasOwnProperty.call(props, 'value');
  const currentVal: number | undefined = isControlled
    ? typeof controlled === 'number' && Number.isFinite(controlled)
      ? controlled
      : undefined
    : internal;

  const [focused, setFocused] = useState(false);
  const [draft, setDraft] = useState(() => formatOreNumericDraft(currentVal, precision));
  const sound = useOreSound();
  const autoId = useId();
  const inputId = providedId ?? autoId;

  useEffect(() => {
    if (!focused) {
      setDraft(formatOreNumericDraft(currentVal, precision));
    }
  }, [currentVal, precision, focused]);

  const emitChange = (next: number | undefined) => {
    if (!isControlled) setInternal(next);
    if (allowEmpty) {
      (onChange as ((v: number | undefined) => void) | undefined)?.(next);
    } else if (typeof next === 'number' && Number.isFinite(next)) {
      (onChange as ((v: number) => void) | undefined)?.(next);
    }
  };

  const commitNumber = (raw: number) => {
    const normalized = clampAndRoundOreNumber(Number.isFinite(raw) ? raw : 0, {
      min: effectiveMin,
      max: effectiveMax,
      precision,
    });
    setDraft(formatOreNumericDraft(normalized, precision));
    if (currentVal !== normalized) {
      emitChange(normalized);
    }
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const text = event.target.value;
    const pattern = allowNeg ? /^-?\d*\.?\d*$/ : /^\d*\.?\d*$/;
    if (!pattern.test(text)) return;

    setDraft(text);

    if (text === '' || text === '-' || text === '.' || text === '-.') {
      if (text === '' && allowEmpty) emitChange(undefined);
      return;
    }

    const parsed = Number(text);
    if (!Number.isFinite(parsed)) return;
    if (effectiveMin !== undefined && parsed < effectiveMin) return;
    if (effectiveMax !== undefined && parsed > effectiveMax) return;
    emitChange(parsed);
  };

  const handleBlur = () => {
    setFocused(false);
    const trimmed = draft.trim();
    if (!trimmed || trimmed === '-' || trimmed === '.' || trimmed === '-.') {
      if (allowEmpty) {
        setDraft('');
        if (currentVal !== undefined) emitChange(undefined);
      } else {
        setDraft(formatOreNumericDraft(currentVal ?? 0, precision));
      }
      return;
    }

    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed)) {
      setDraft(formatOreNumericDraft(currentVal, precision));
      return;
    }

    const normalized = clampAndRoundOreNumber(parsed, {
      min: effectiveMin,
      max: effectiveMax,
      precision,
    });
    setDraft(formatOreNumericDraft(normalized, precision));
    if (currentVal !== normalized) {
      emitChange(normalized);
    }
  };

  const spinW = size === 'sm' ? 24 : size === 'lg' ? 32 : 28;
  const resolvedSuffix = suffix ?? (unit ? <span className="ore-num-input__unit">{unit}</span> : null);
  const numericForSpin = currentVal ?? 0;
  const hasValue = typeof currentVal === 'number' && Number.isFinite(currentVal);

  return (
    <div className={`ore-field${className ? ` ${className}` : ''}`}>
      {label && (
        <label htmlFor={inputId} className="ore-field__label">
          {label}
        </label>
      )}
      <div style={{ display: 'flex', alignItems: 'stretch', width: '100%' }}>
        <div
          className={[
            'ore-input-shell',
            size !== 'md' ? `ore-input-shell--${size}` : '',
            'ore-num-input',
            highlighted ? 'ore-num-input--highlighted' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ flex: 1 }}
          data-error={invalid ? 'true' : undefined}
        >
          {prefix && <span className="ore-num-input__affix">{prefix}</span>}
          <input
            ref={ref}
            id={inputId}
            type="text"
            inputMode="decimal"
            value={draft}
            disabled={disabled}
            placeholder={placeholder}
            aria-label={ariaLabel}
            className={`ore-input-native ore-num-input__native ore-num-input__native--${align}`}
            onFocus={(event) => {
              setFocused(true);
              if (selectOnFocus) event.currentTarget.select();
            }}
            onBlur={handleBlur}
            onChange={handleTextChange}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.currentTarget.blur();
              } else if (controls && event.key === 'ArrowUp') {
                event.preventDefault();
                commitNumber(numericForSpin + step);
              } else if (controls && event.key === 'ArrowDown') {
                event.preventDefault();
                commitNumber(numericForSpin - step);
              }
            }}
          />
          {clearable && allowEmpty && hasValue && !disabled && (
            <button
              type="button"
              className="ore-num-input__clear"
              aria-label="Clear value"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                setDraft('');
                emitChange(undefined);
              }}
            >
              <OreIcon name="close" size={10} />
            </button>
          )}
          {resolvedSuffix && <span className="ore-num-input__affix">{resolvedSuffix}</span>}
        </div>

        {controls && (
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: -2 }}>
            <button
              type="button"
              disabled={disabled || (effectiveMax !== undefined && numericForSpin >= effectiveMax)}
              aria-label="Increment"
              onClick={() => {
                sound.play('click');
                commitNumber(numericForSpin + step);
              }}
              style={{
                flex: 1,
                width: spinW,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--ore-b-neutral-face)',
                color: 'var(--ore-b-neutral-text)',
                border: '2px solid var(--ore-ctrl-border)',
                boxShadow: 'inset 0 0 0 1px var(--ore-b-neutral-rim)',
                cursor: disabled ? 'not-allowed' : 'pointer',
                padding: 0,
              }}
            >
              <OreIcon name="chevron-up" size={10} />
            </button>
            <button
              type="button"
              disabled={disabled || (effectiveMin !== undefined && numericForSpin <= effectiveMin)}
              aria-label="Decrement"
              onClick={() => {
                sound.play('click');
                commitNumber(numericForSpin - step);
              }}
              style={{
                flex: 1,
                width: spinW,
                marginTop: -2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--ore-b-neutral-face)',
                color: 'var(--ore-b-neutral-text)',
                border: '2px solid var(--ore-ctrl-border)',
                boxShadow: 'inset 0 0 0 1px var(--ore-b-neutral-rim)',
                cursor: disabled ? 'not-allowed' : 'pointer',
                padding: 0,
              }}
            >
              <OreIcon name="chevron-down" size={10} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

export interface OreNumberInputComponent {
  (props: OreNumberInputStrictProps & React.RefAttributes<HTMLInputElement>): React.ReactElement | null;
  (props: OreNumberInputNullableProps & React.RefAttributes<HTMLInputElement>): React.ReactElement | null;
  displayName?: string;
}

export const OreNumberInput = OreNumberInputInner as unknown as OreNumberInputComponent;

/* ==========================================================================
   3. OreTagInput (Multi-Tag / Chip Input with Presets)
   ========================================================================== */
export interface OreTagInputProps {
  tags?: string[];
  defaultTags?: string[];
  onChange?: (tags: string[]) => void;
  suggestions?: string[];
  label?: string;
  placeholder?: string;
  maxTags?: number;
}

export function OreTagInput({
  tags: controlled,
  defaultTags = ['survival', 'redstone'],
  onChange,
  suggestions = ['hardcore', 'pvp', 'realms', 'skyblock', '1.21'],
  label,
  placeholder = 'Add tag + Enter...',
  maxTags = 10,
}: OreTagInputProps) {
  const [internal, setInternal] = useState<string[]>(defaultTags);
  const [draft, setDraft] = useState('');
  const sound = useOreSound();
  const list = controlled ?? internal;

  const commit = (next: string[]) => {
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
  };

  const addTag = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (!clean || list.includes(clean) || list.length >= maxTags) return;
    sound.play('click');
    commit([...list, clean]);
    setDraft('');
  };

  const removeTag = (tag: string) => {
    sound.play('toggleOff');
    commit(list.filter((t) => t !== tag));
  };

  const available = suggestions.filter((s) => !list.includes(s));

  return (
    <div className="ore-field">
      {label && <span className="ore-field__label">{label}</span>}
      <div
        className="ore-input-shell"
        style={{ flexWrap: 'wrap', padding: '6px 8px', gap: 6, minHeight: 40 }}
      >
        {list.map((tag) => (
          <OreBadge key={tag} tone="primary" style={{ paddingRight: 4 }}>
            <span>{tag}</span>
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => removeTag(tag)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                display: 'inline-flex',
                padding: 1,
              }}
            >
              <OreIcon name="close" size={10} />
            </button>
          </OreBadge>
        ))}
        <input
          type="text"
          value={draft}
          placeholder={list.length < maxTags ? placeholder : ''}
          className="ore-input-native"
          style={{ minWidth: 110, padding: '2px 0' }}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              addTag(draft);
            } else if (e.key === 'Backspace' && !draft && list.length > 0) {
              removeTag(list[list.length - 1]);
            }
          }}
        />
      </div>
      {available.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 11, color: 'var(--ore-muted)' }}>Quick add:</span>
          {available.slice(0, 5).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addTag(s)}
              style={{
                background: 'var(--ore-bg-header)',
                border: '2px solid var(--ore-outer-frame)',
                color: 'var(--ore-ink-secondary)',
                fontSize: 11,
                fontFamily: 'inherit',
                padding: '1px 7px',
                cursor: 'pointer',
              }}
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   4. OreMultiSelect (Searchable Combobox with OreCheckbox Rows)
   ========================================================================== */
export interface OreMultiSelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface OreMultiSelectProps {
  options: OreMultiSelectOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  label?: string;
  placeholder?: string;
}

export function OreMultiSelect({
  options,
  value: controlled,
  defaultValue = [],
  onChange,
  label,
  placeholder = 'Select packs or biomes...',
}: OreMultiSelectProps) {
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const sound = useOreSound();
  const selected = controlled ?? internal;

  const commit = (next: string[]) => {
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
  };

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggleVal = (val: string) => {
    sound.play('click');
    commit(selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val]);
  };

  const filtered = options.filter((o) => o.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="ore-field" ref={ref}>
      {label && <span className="ore-field__label">{label}</span>}
      <div className="ore-select">
        <OreBrick
          as="button"
          tone="neutral"
          fullWidth
          interactive
          aria-expanded={open}
          capStyle={{ justifyContent: 'space-between' }}
          onClick={() => {
            sound.play('click');
            setOpen((v) => !v);
          }}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {selected.length === 0
              ? placeholder
              : `${selected.length} selected (${options
                  .filter((o) => selected.includes(o.value))
                  .map((o) => o.label)
                  .slice(0, 2)
                  .join(', ')}${selected.length > 2 ? '…' : ''})`}
          </span>
          <OreIcon name={open ? 'chevron-up' : 'chevron-down'} size={13} />
        </OreBrick>

        {open && (
          <div className="ore-select__menu" style={{ padding: 6 }}>
            <div className="ore-input-shell ore-input-shell--sm" style={{ marginBottom: 6 }}>
              <OreIcon name="search" size={12} />
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Filter options..."
                className="ore-input-native"
              />
            </div>
            <div style={{ maxHeight: 160, overflowY: 'auto' }}>
              {filtered.map((opt) => {
                const isSel = selected.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    data-selected={isSel ? 'true' : undefined}
                    className="ore-select__option"
                    onClick={() => toggleVal(opt.value)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <span
                        className="ore-checkbox ore-checkbox--sm"
                        aria-checked={isSel}
                        style={{ pointerEvents: 'none' }}
                      >
                        {isSel && <OreIcon name="check" size={10} />}
                      </span>
                      {opt.icon}
                      <span>{opt.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: 6,
                marginTop: 6,
                borderTop: '1px solid var(--ore-rule)',
              }}
            >
              <OreBrick as="button" size="xs" tone="ghost" interactive onClick={() => commit([])}>
                Clear
              </OreBrick>
              <OreBrick
                as="button"
                size="xs"
                tone="primary"
                interactive
                onClick={() => commit(options.map((o) => o.value))}
              >
                Select All
              </OreBrick>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   5. OreColorPicker (16 Minecraft Dye & Biome Swatches + Live Hex Input)
   ========================================================================== */
export const MINECRAFT_DYE_SWATCHES = [
  { name: 'Emerald', hex: '#3C8527' },
  { name: 'Moss', hex: '#639C2A' },
  { name: 'Diamond', hex: '#2CC7BF' },
  { name: 'Lapis', hex: '#2B6CB0' },
  { name: 'Amethyst', hex: '#7E4AD1' },
  { name: 'Magenta', hex: '#C74EBD' },
  { name: 'Sakura', hex: '#E384A4' },
  { name: 'Crimson', hex: '#B82E35' },
  { name: 'Copper', hex: '#D46E35' },
  { name: 'Gold', hex: '#E5B02E' },
  { name: 'Sandstone', hex: '#D8C89B' },
  { name: 'Snow', hex: '#F0F3F7' },
  { name: 'Stone', hex: '#9A9EA6' },
  { name: 'Deepslate', hex: '#484B54' },
  { name: 'Terracotta', hex: '#8F4C36' },
  { name: 'Obsidian', hex: '#1B1826' },
] as const;

export interface OreColorPickerProps {
  value?: string;
  defaultValue?: string;
  onChange?: (hex: string) => void;
  label?: string;
  swatches?: ReadonlyArray<{ name: string; hex: string }>;
}

export function OreColorPicker({
  value: controlled,
  defaultValue = '#3C8527',
  onChange,
  label,
  swatches = MINECRAFT_DYE_SWATCHES,
}: OreColorPickerProps) {
  const [internal, setInternal] = useState(defaultValue);
  const sound = useOreSound();
  const hex = controlled ?? internal;

  const pick = (next: string) => {
    if (controlled === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div className="ore-field">
      {label && <span className="ore-field__label">{label}</span>}
      <OreSurface variant="well" padding="sm" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 4 }}>
          {swatches.map((sw) => {
            const active = sw.hex.toLowerCase() === hex.toLowerCase();
            return (
              <button
                key={sw.hex}
                type="button"
                title={`${sw.name} (${sw.hex})`}
                aria-label={`${sw.name} ${sw.hex}`}
                aria-pressed={active}
                onClick={() => {
                  sound.play('click');
                  pick(sw.hex);
                }}
                style={{
                  height: 26,
                  padding: 0,
                  background: sw.hex,
                  border: '2px solid var(--ore-ctrl-border)',
                  boxShadow: active
                    ? '0 0 0 2px var(--ore-contour-white), inset 0 0 0 2px rgba(255,255,255,0.45)'
                    : 'inset 2px 2px 0 rgba(255,255,255,0.32), inset -2px -2px 0 rgba(0,0,0,0.28)',
                  cursor: 'pointer',
                  zIndex: active ? 2 : undefined,
                }}
              />
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              width: 28,
              height: 28,
              background: hex,
              border: '2px solid var(--ore-ctrl-border)',
              flexShrink: 0,
            }}
          />
          <div className="ore-input-shell ore-input-shell--sm" style={{ flex: 1 }}>
            <input
              type="text"
              value={hex}
              aria-label="Hex color"
              className="ore-input-native"
              style={{ fontFamily: 'var(--ore-font-mono)', fontSize: 12 }}
              onChange={(e) => pick(e.target.value)}
            />
          </div>
        </div>
      </OreSurface>
    </div>
  );
}

/* ==========================================================================
   6. OreRating (Interactive Pixel Star / Heart / Minecoin Rating Bar)
   ========================================================================== */
export interface OreRatingProps {
  value?: number;
  defaultValue?: number;
  max?: number;
  icon?: 'star-gold' | 'heart' | 'minecoin';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  readOnly?: boolean;
  onChange?: (rating: number) => void;
}

export function OreRating({
  value: controlled,
  defaultValue = 4,
  max = 5,
  icon = 'star-gold',
  size = 'md',
  label,
  readOnly = false,
  onChange,
}: OreRatingProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const sound = useOreSound();
  const val = controlled ?? internal;
  const display = hoverIdx ?? val;
  const px = size === 'sm' ? 18 : size === 'lg' ? 28 : 22;

  return (
    <div className="ore-field" style={{ width: 'auto' }}>
      {label && <span className="ore-field__label">{label}</span>}
      <div
        role="radiogroup"
        aria-label={label ?? 'Rating'}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
        onMouseLeave={() => setHoverIdx(null)}
      >
        {Array.from({ length: max }, (_, i) => {
          const score = i + 1;
          const active = score <= display;
          return (
            <button
              key={score}
              type="button"
              disabled={readOnly}
              aria-label={`${score} of ${max}`}
              onMouseEnter={() => !readOnly && setHoverIdx(score)}
              onClick={() => {
                if (readOnly) return;
                sound.play('click');
                if (controlled === undefined) setInternal(score);
                onChange?.(score);
              }}
              style={{
                background: 'transparent',
                border: '2px solid transparent',
                padding: 2,
                cursor: readOnly ? 'default' : 'pointer',
                display: 'inline-flex',
                transform: !readOnly && hoverIdx === score ? 'translateY(-2px)' : undefined,
              }}
            >
              <OreIcon
                name={icon === 'heart' && !active ? 'heart-empty' : icon}
                size={px}
                dimmed={icon !== 'heart' && !active}
              />
            </button>
          );
        })}
        <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ore-muted)', marginLeft: 4 }}>
          {val}/{max}
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
   7. OreKeybindInput (Minecraft Controls Keycap Recorder!)
   ========================================================================== */
export interface OreKeybindInputProps {
  value?: string;
  defaultValue?: string;
  onChange?: (keybind: string) => void;
  label?: string;
  description?: string;
  size?: 'sm' | 'md';
}

export function OreKeybindInput({
  value: controlled,
  defaultValue = 'E',
  onChange,
  label,
  description,
  size = 'md',
}: OreKeybindInputProps) {
  const [internal, setInternal] = useState(defaultValue);
  const [listening, setListening] = useState(false);
  const sound = useOreSound();
  const keybind = controlled !== undefined ? controlled : internal;

  useEffect(() => {
    if (!listening) return;
    const onKey = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.key === 'Escape') {
        setListening(false);
        return;
      }
      if (e.key === 'Backspace') {
        if (controlled === undefined) setInternal('UNBOUND');
        onChange?.('UNBOUND');
        setListening(false);
        sound.play('toggleOff');
        return;
      }
      const parts: string[] = [];
      if (e.ctrlKey) parts.push('CTRL');
      if (e.shiftKey) parts.push('SHIFT');
      if (e.altKey) parts.push('ALT');
      const main = e.key === ' ' ? 'SPACE' : e.key.toUpperCase();
      if (!['CONTROL', 'SHIFT', 'ALT', 'META'].includes(main)) parts.push(main);
      const combo = parts.join(' + ') || main;
      if (controlled === undefined) setInternal(combo);
      onChange?.(combo);
      setListening(false);
      sound.play('toggleOn');
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [listening, controlled, onChange, sound]);

  const cap = (
    <OreBrick
      as="button"
      size={size}
      tone={listening ? 'accent' : keybind === 'UNBOUND' ? 'danger' : 'neutral'}
      interactive
      className={listening ? 'ore-keybind-listening' : undefined}
      capStyle={{ minWidth: 96, fontFamily: 'var(--ore-font-mono)', fontSize: size === 'sm' ? 11.5 : 12.5 }}
      onClick={() => {
        sound.play('click');
        setListening((v) => !v);
      }}
    >
      {listening ? '> KEY... <' : keybind}
    </OreBrick>
  );

  if (!label) return cap;

  return (
    <div className="ore-switch-field ore-switch-field--full">
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
        {description && <div style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>{description}</div>}
      </div>
      {cap}
    </div>
  );
}

/* ==========================================================================
   8. OreDropzone (Resource Pack / .mcworld File Upload Well)
   ========================================================================== */
export interface OreDropzoneProps {
  accept?: string;
  title?: string;
  subtitle?: string;
  files?: string[];
  onFilesChange?: (files: string[]) => void;
}

export function OreDropzone({
  accept = '.mcpack,.mcworld,.zip',
  title = 'Drop .mcpack / .mcworld files here',
  subtitle = 'Or click to browse local behavior & resource packs',
  files: controlled,
  onFilesChange,
}: OreDropzoneProps) {
  const [internal, setInternal] = useState<string[]>(['Faithful_OreUI_v2.mcpack']);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const sound = useOreSound();
  const list = controlled ?? internal;

  const addNames = (names: string[]) => {
    if (!names.length) return;
    const merged = Array.from(new Set([...list, ...names]));
    if (controlled === undefined) setInternal(merged);
    sound.play('place');
    onFilesChange?.(merged);
  };

  const remove = (name: string) => {
    const next = list.filter((f) => f !== name);
    if (controlled === undefined) setInternal(next);
    sound.play('toggleOff');
    onFilesChange?.(next);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept={accept}
        style={{ display: 'none' }}
        onChange={(e) => {
          const names = Array.from(e.target.files ?? []).map((f) => f.name);
          addNames(names);
          e.target.value = '';
        }}
      />
      <div
        role="button"
        tabIndex={0}
        className="ore-dropzone"
        data-dragging={dragging ? 'true' : undefined}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const names = Array.from(e.dataTransfer.files).map((f) => f.name);
          addNames(names);
        }}
      >
        <OreIcon name="book-quill" size={28} />
        <div style={{ fontSize: 13, fontWeight: 700 }}>{title}</div>
        <div style={{ fontSize: 11.5, color: 'var(--ore-muted)' }}>{subtitle}</div>
      </div>

      {list.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {list.map((name) => (
            <OreSurface
              key={name}
              variant="card"
              padding="xs"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 10px' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                <OreIcon name="chest" size={16} />
                <span>{name}</span>
              </span>
              <OreBrick
                as="button"
                size="xs"
                tone="ghost"
                interactive
                aria-label={`Remove ${name}`}
                onClick={() => remove(name)}
              >
                <OreIcon name="close" size={11} />
              </OreBrick>
            </OreSurface>
          ))}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   9. OreFieldset & OreFormRow (Structured Bedrock Settings Group Layout)
   ========================================================================== */
export interface OreFieldsetProps {
  legend: string;
  icon?: React.ReactNode;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
}

export function OreFieldset({ legend, icon, headerRight, children }: OreFieldsetProps) {
  return (
    <div className="ore-fieldset">
      <div className="ore-fieldset__legend">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          {icon}
          <span>{legend}</span>
        </span>
        {headerRight}
      </div>
      <div>{children}</div>
    </div>
  );
}

export interface OreFormRowProps {
  label: string;
  description?: string;
  children: React.ReactNode;
}

export function OreFormRow({ label, description, children }: OreFormRowProps) {
  return (
    <div className="ore-form-row">
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
        {description && <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginTop: 1 }}>{description}</div>}
      </div>
      <div style={{ flexShrink: 0 }}>{children}</div>
    </div>
  );
}
