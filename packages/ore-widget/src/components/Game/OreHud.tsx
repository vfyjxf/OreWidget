import React from 'react';
import { OreBackground, OreSurface } from '../../base';
import type { OreBackgroundPattern } from '../../base';
import { OreIcon } from '../../icons';
import { OreBadge } from '../Feedback/OreFeedback';
import { OreIconButton } from '../Button/OreButton';

/* ==========================================================================
   OreProgressBar
   - 'xp' & 'boss': Exact 3-band center-luminous in-game Minecraft HUD bars
     (decoded directly from experiencebarempty.png / experiencebarfull.png & Boss Bar)
   - 'primary' | 'accent' | 'health' | 'gold' | 'realms': Authentic Bedrock OreUI
     chunky 16px progress bars with full 4-sided 2px bright inner rim
     (decoded directly from Ore UI - "Progress Bar Default/Negative Fill".png)
   ========================================================================== */
export type OreProgressTone = 'primary' | 'xp' | 'health' | 'accent' | 'boss' | 'gold' | 'realms';

const OREUI_PROGRESS_PALETTE: Record<
  Exclude<OreProgressTone, 'xp' | 'boss'>,
  { fill: string; rim: string; sh: string; border?: string; bg?: string }
> = {
  primary: {
    fill: 'var(--ore-b-primary-face)',
    rim: 'var(--ore-b-primary-rim)',
    sh: 'var(--ore-b-primary-lip-mid)',
  },
  accent: {
    fill: '#067BFF',
    rim: '#48B7FF',
    sh: '#0455B8',
    border: '#1F364C',
    bg: '#1F364C',
  },
  health: {
    fill: '#CC2A2D',
    rim: '#FB7876',
    sh: '#8A181A',
    border: '#5A0E0E',
    bg: '#3B0D0E',
  },
  gold: {
    fill: 'var(--ore-b-gold-face)',
    rim: 'var(--ore-b-gold-rim)',
    sh: 'var(--ore-b-gold-lip-mid)',
  },
  realms: {
    fill: 'var(--ore-b-realms-face)',
    rim: 'var(--ore-b-realms-rim)',
    sh: 'var(--ore-b-realms-lip-mid)',
  },
};

export interface OreProgressBarProps {
  value: number;
  max?: number;
  tone?: OreProgressTone;
  /** Number of discrete blocks (for OreUI bars) or pixel nub notches (for XP / Boss bars). 0 = smooth */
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
  tone = 'primary',
  segments,
  label,
  rightText,
  centeredLabel,
  height,
}: OreProgressBarProps) {
  const pct = max <= 0 ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  const isXp = tone === 'xp';
  const isBoss = tone === 'boss';
  const isGameHudBar = isXp || isBoss;

  const resolvedSegments = segments ?? (isXp ? 18 : isBoss ? 12 : 0);
  const resolvedHeight = height ?? (isGameHudBar ? 10 : 16);
  const isCentered = centeredLabel ?? isBoss;

  const header = (label || rightText) && (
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
          textShadow: isBoss ? '0 2px 0 rgba(0, 0, 0, 0.7)' : undefined,
        }}
      >
        {label}
      </span>
      {!isCentered && rightText && (
        <span style={{ color: 'var(--ore-muted)', fontWeight: 600 }}>{rightText}</span>
      )}
    </div>
  );

  // Authentic Minecraft 3-band center-luminous pixel bars (XP Bar & Boss Bar)
  if (isGameHudBar) {
    const borderColor = isXp ? '#0E1110' : '#1A0820';
    const emptyBg = isXp
      ? 'linear-gradient(to bottom, #26302B 0 2px, #121E1A 2px calc(100% - 2px), #26302B calc(100% - 2px) 100%)'
      : 'linear-gradient(to bottom, #36143D 0 2px, #1E0A24 2px calc(100% - 2px), #36143D calc(100% - 2px) 100%)';
    const fillBg = isXp
      ? 'linear-gradient(to bottom, #74A74A 0 2px, #AEEE7A 2px calc(100% - 2px), #699843 calc(100% - 2px) 100%)'
      : 'linear-gradient(to bottom, #B825BF 0 2px, #F25CF7 2px calc(100% - 2px), #8A1591 calc(100% - 2px) 100%)';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, width: '100%' }}>
        {header}
        <div
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          className="ore-progress__bar"
          style={{
            height: resolvedHeight,
            background: emptyBg,
            borderColor: borderColor,
            boxShadow: 'none',
          }}
        >
          <div className="ore-progress__fill" style={{ width: `${pct}%`, background: fillBg }} />
          {resolvedSegments > 1 && (
            <div className="ore-progress__nubs" aria-hidden="true">
              {Array.from({ length: resolvedSegments }, (_, i) => (
                <span
                  key={i}
                  className="ore-progress__nub"
                  style={{ borderRightColor: isXp ? 'rgba(14, 17, 16, 0.62)' : 'rgba(26, 8, 32, 0.72)' }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Authentic Bedrock OreUI Progress Bar (decoded from Ore UI - "Progress Bar".png: chunky 4-sided bright inner rim)
  const pal = OREUI_PROGRESS_PALETTE[tone];
  const filledBlocks = resolvedSegments > 1 ? Math.round((pct / 100) * resolvedSegments) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
      {header}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className="ore-progress__bar"
        style={
          {
            height: resolvedHeight,
            borderColor: pal.border ?? 'var(--ore-ctrl-border)',
            background: pal.bg ?? 'var(--ore-tr-off-bg)',
            '--_prog-fill': pal.fill,
            '--_prog-rim': pal.rim,
            '--_prog-sh': pal.sh,
          } as React.CSSProperties
        }
      >
        {resolvedSegments > 1 ? (
          <div className="ore-progress__blocks" aria-hidden="true">
            {Array.from({ length: resolvedSegments }, (_, i) => (
              <span
                key={i}
                className="ore-progress__block"
                data-filled={i < filledBlocks ? 'true' : undefined}
                style={{ background: i < filledBlocks ? pal.fill : (pal.bg ?? undefined) }}
              />
            ))}
          </div>
        ) : (
          <div
            className="ore-progress__fill ore-progress__fill--oreui"
            style={{
              width: `${pct}%`,
              background: pal.fill,
              borderRightWidth: pct <= 0 || pct >= 100 ? 0 : 2,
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
