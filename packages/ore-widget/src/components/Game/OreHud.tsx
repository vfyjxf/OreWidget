import React from 'react';
import { OreBackground, OreSurface } from '../../base';
import type { OreBackgroundPattern } from '../../base';
import { OreIcon } from '../../icons';
import { OreBadge } from '../Feedback/OreFeedback';
import { OreIconButton } from '../Button/OreButton';

/* ==========================================================================
   OreProgressBar (Segmented XP / Health / Boss / Accent Meter)
   ========================================================================== */
export type OreProgressTone = 'xp' | 'health' | 'accent' | 'boss';

const PROGRESS_PALETTE: Record<OreProgressTone, { fill: string; hi: string; sh: string }> = {
  xp: { fill: 'var(--ore-xp-fill)', hi: 'var(--ore-xp-hi)', sh: 'var(--ore-xp-sh)' },
  health: { fill: '#D92B2B', hi: '#FF7D7D', sh: '#8A1414' },
  accent: { fill: 'var(--ore-b-accent-face)', hi: 'var(--ore-b-accent-rim)', sh: 'var(--ore-b-accent-lip-mid)' },
  boss: { fill: '#B026C9', hi: '#EC8AFF', sh: '#6B127D' },
};

export interface OreProgressBarProps {
  value: number;
  max?: number;
  tone?: OreProgressTone;
  segments?: number;
  label?: string;
  rightText?: string;
  height?: number;
}

export function OreProgressBar({
  value,
  max = 100,
  tone = 'xp',
  segments = 10,
  label,
  rightText,
  height = 14,
}: OreProgressBarProps) {
  const pct = max <= 0 ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  const p = PROGRESS_PALETTE[tone];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%' }}>
      {(label || rightText) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12 }}>
          <span style={{ fontWeight: 600 }}>{label}</span>
          {rightText && <span style={{ color: 'var(--ore-muted)', fontWeight: 600 }}>{rightText}</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className="ore-progress__bar"
        style={{ height }}
      >
        <div
          className="ore-progress__fill"
          style={{
            width: `${pct}%`,
            background: p.fill,
            boxShadow: `inset 0 2px 0 ${p.hi}, inset 0 -2px 0 ${p.sh}`,
          }}
        />
        {segments > 1 && (
          <div className="ore-progress__segments" aria-hidden="true">
            {Array.from({ length: segments }, (_, i) => (
              <span key={i} className="ore-progress__segment" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   OreHudBars (Survival Hearts + Armor + Hunger + Segmented XP Level Bar)
   ========================================================================== */
export interface OreHudBarsProps {
  /** 0..10 hearts */
  health?: number;
  /** 0..10 armor shields */
  armor?: number;
  /** 0..10 hunger drumsticks */
  hunger?: number;
  /** XP level integer */
  level?: number;
  /** 0..100 progress toward next level */
  xpProgress?: number;
}

export function OreHudBars({
  health = 8,
  armor = 6,
  hunger = 9,
  level = 30,
  xpProgress = 72,
}: OreHudBarsProps) {
  return (
    <OreSurface variant="well" padding="md" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', gap: 2 }} aria-label={`Armor ${armor} of 10`}>
            {Array.from({ length: 10 }, (_, i) => (
              <OreIcon key={i} name={i < armor ? 'armor' : 'armor-empty'} size={14} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 2 }} aria-label={`Health ${health} of 10`}>
            {Array.from({ length: 10 }, (_, i) => (
              <OreIcon key={i} name={i < health ? 'heart' : 'heart-empty'} size={14} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 2 }} aria-label={`Hunger ${hunger} of 10`}>
          {Array.from({ length: 10 }, (_, i) => (
            <OreIcon key={i} name={i < hunger ? 'hunger' : 'hunger-empty'} size={14} />
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span
          style={{
            fontSize: 12.5,
            fontWeight: 700,
            color: 'var(--ore-xp-fill)',
            textShadow: '1px 1px 0 #111',
            whiteSpace: 'nowrap',
          }}
        >
          LVL {level}
        </span>
        <OreProgressBar value={xpProgress} max={100} tone="xp" segments={10} height={12} />
      </div>
    </OreSurface>
  );
}

/* ==========================================================================
   OreWorldCard (Bedrock Play Screen World List Tile)
   ========================================================================== */
export interface OreWorldCardProps {
  name: string;
  mode: string;
  lastPlayed: string;
  sizeLabel: string;
  thumbnailPattern?: OreBackgroundPattern;
  selected?: boolean;
  onPlay?: () => void;
  onEdit?: () => void;
  onSelect?: () => void;
}

export function OreWorldCard({
  name,
  mode,
  lastPlayed,
  sizeLabel,
  thumbnailPattern = 'panorama',
  selected = false,
  onPlay,
  onEdit,
  onSelect,
}: OreWorldCardProps) {
  return (
    <OreSurface
      variant="card"
      interactive
      selected={selected}
      onClick={onSelect}
      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 8 }}
    >
      <OreBackground
        pattern={thumbnailPattern}
        vignette
        style={{
          width: 84,
          height: 52,
          border: '2px solid var(--ore-ctrl-border)',
          flexShrink: 0,
        }}
      />

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13.5, fontWeight: 700 }}>{name}</span>
          <OreBadge tone={mode.toLowerCase().includes('creative') ? 'accent' : 'primary'}>{mode}</OreBadge>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--ore-muted)', marginTop: 3 }}>
          {lastPlayed} · {sizeLabel}
        </div>
      </div>

      <div
        style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        onClick={(e) => e.stopPropagation()}
      >
        {onPlay && (
          <OreIconButton
            tone="primary"
            size="sm"
            aria-label={`Play ${name}`}
            icon={<OreIcon name="play" size={14} />}
            onClick={onPlay}
          />
        )}
        {onEdit && (
          <OreIconButton
            tone="neutral"
            size="sm"
            aria-label={`Edit ${name}`}
            icon={<OreIcon name="gear" size={14} />}
            onClick={onEdit}
          />
        )}
      </div>
    </OreSurface>
  );
}
