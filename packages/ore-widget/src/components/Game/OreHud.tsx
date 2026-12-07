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

const PROGRESS_PALETTE: Record<OreProgressTone, { fill: string; hi: string; sh: string; track: string }> = {
  xp: { fill: '#7CE832', hi: '#BAFF85', sh: '#449113', track: '#1B2217' },
  health: { fill: '#D92B2B', hi: '#FF7D7D', sh: '#8A1414', track: '#241414' },
  accent: { fill: 'var(--ore-b-accent-face)', hi: 'var(--ore-b-accent-rim)', sh: 'var(--ore-b-accent-lip-mid)', track: 'var(--ore-bg-inset)' },
  boss: { fill: '#C724D9', hi: '#F599FF', sh: '#781085', track: '#221026' },
};

export interface OreProgressBarProps {
  value: number;
  max?: number;
  tone?: OreProgressTone;
  segments?: number;
  label?: string;
  rightText?: string;
  /** Center the label above the bar (authentic Minecraft Boss Bar style) */
  centeredLabel?: boolean;
  height?: number;
}

export function OreProgressBar({
  value,
  max = 100,
  tone = 'xp',
  segments,
  label,
  rightText,
  centeredLabel,
  height,
}: OreProgressBarProps) {
  const pct = max <= 0 ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  const p = PROGRESS_PALETTE[tone];
  const isBoss = tone === 'boss';
  const resolvedSegments = segments ?? (tone === 'xp' ? 18 : isBoss ? 10 : 10);
  const resolvedHeight = height ?? (tone === 'xp' ? 10 : isBoss ? 10 : 12);
  const isCentered = centeredLabel ?? isBoss;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5, width: '100%' }}>
      {(label || rightText) && (
        <div
          style={{
            display: 'flex',
            justifyContent: isCentered ? 'center' : 'space-between',
            alignItems: 'center',
            gap: 8,
            fontSize: 12.5,
          }}
        >
          <span
            style={{
              fontWeight: 700,
              letterSpacing: isBoss ? '0.03em' : undefined,
              textShadow: isBoss ? '0 1px 0 rgba(0, 0, 0, 0.55)' : undefined,
            }}
          >
            {label}
          </span>
          {!isCentered && rightText && (
            <span style={{ color: 'var(--ore-muted)', fontWeight: 600 }}>{rightText}</span>
          )}
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        {isBoss && (
          <span
            aria-hidden="true"
            style={{
              width: 6,
              height: resolvedHeight + 4,
              background: '#52155C',
              border: '2px solid var(--ore-ctrl-border)',
              marginRight: -2,
              zIndex: 2,
              flexShrink: 0,
            }}
          />
        )}
        <div
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          className="ore-progress__bar"
          style={{ height: resolvedHeight, background: p.track, flex: 1 }}
        >
          <div
            className="ore-progress__fill"
            style={{
              width: `${pct}%`,
              background: p.fill,
              boxShadow: `inset 0 2px 0 ${p.hi}, inset 0 -2px 0 ${p.sh}`,
            }}
          />
          {resolvedSegments > 1 && (
            <div className="ore-progress__segments" aria-hidden="true">
              {Array.from({ length: resolvedSegments }, (_, i) => (
                <span key={i} className="ore-progress__segment" />
              ))}
            </div>
          )}
        </div>
        {isBoss && (
          <span
            aria-hidden="true"
            style={{
              width: 6,
              height: resolvedHeight + 4,
              background: '#52155C',
              border: '2px solid var(--ore-ctrl-border)',
              marginLeft: -2,
              zIndex: 2,
              flexShrink: 0,
            }}
          />
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   OreHudBars (Authentic In-Game Minecraft Survival HUD: Armor/Health Left, Hunger Right,
   Thin 18-Segment XP Bar with Centered Floating Level Number!)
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
    <OreSurface variant="well" padding="md" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {/* Top Row: Left = Armor stacked above Health, Right = Hunger right-aligned (crisp 18px 2x integer pixel scale!) */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <div style={{ display: 'flex', gap: 1 }} aria-label={`Armor ${armor} of 10`}>
            {Array.from({ length: 10 }, (_, i) => (
              <OreIcon key={i} name={i < armor ? 'armor' : 'armor-empty'} size={18} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: 1 }} aria-label={`Health ${health} of 10`}>
            {Array.from({ length: 10 }, (_, i) => (
              <OreIcon key={i} name={i < health ? 'heart' : 'heart-empty'} size={18} />
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 1 }} aria-label={`Hunger ${hunger} of 10`}>
          {Array.from({ length: 10 }, (_, i) => {
            const filled = 10 - i <= hunger;
            return <OreIcon key={i} name={filled ? 'hunger' : 'hunger-empty'} size={18} />;
          })}
        </div>
      </div>

      {/* Authentic Minecraft XP Bar with Centered Floating Glowing Green Level Numeral */}
      <div style={{ position: 'relative', paddingTop: 10 }}>
        <span
          aria-label={`Level ${level}`}
          style={{
            position: 'absolute',
            left: '50%',
            top: -1,
            transform: 'translateX(-50%)',
            zIndex: 4,
            fontSize: 13.5,
            fontWeight: 800,
            lineHeight: 1,
            color: '#80FF20',
            textShadow:
              '1px 0 0 #0B1206, -1px 0 0 #0B1206, 0 1px 0 #0B1206, 0 -1px 0 #0B1206, 0 2px 0 #0B1206',
            pointerEvents: 'none',
          }}
        >
          {level}
        </span>
        <OreProgressBar value={xpProgress} max={100} tone="xp" segments={18} height={10} />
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
