import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import toastFrameImg from '../../assets/ui/toast-frame.png';
import { OreIcon } from '../../icons';
import { useOreSound } from '../../audio/OreSoundProvider';
import { OreWindow } from '../Feedback/OreFeedback';

/* ==========================================================================
   OreModal
   ========================================================================== */
export interface OreModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: number;
  children: React.ReactNode;
}

export function OreModal({
  open,
  onClose,
  title,
  subtitle,
  icon,
  footer,
  maxWidth = 520,
  children,
}: OreModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="ore-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ore-modal" style={{ maxWidth }}>
        <OreWindow title={title} subtitle={subtitle} icon={icon} onClose={onClose} footer={footer}>
          {children}
        </OreWindow>
      </div>
    </div>
  );
}

/* ==========================================================================
   OreToastProvider & useOreToast
   Authentic Minecraft Pixel-Stepped Advancement / Recipe Toast (official 9-slice frame)
   ========================================================================== */
export type OreToastVariant = 'task' | 'goal' | 'challenge' | 'recipe';

const TOAST_META: Record<OreToastVariant, { defaultEyebrow: string; color: string }> = {
  task: { defaultEyebrow: 'Advancement Made!', color: '#FFFF00' },
  goal: { defaultEyebrow: 'Goal Reached!', color: '#55FFFF' },
  challenge: { defaultEyebrow: 'Challenge Complete!', color: '#FF55FF' },
  recipe: { defaultEyebrow: 'New recipe unlocked!', color: '#FFFFFF' },
};

export interface OreToastOptions {
  /** 'task' (yellow Advancement Made!), 'goal' (cyan), 'challenge' (magenta), 'recipe' (white) */
  variant?: OreToastVariant;
  eyebrow?: string;
  title: string;
  /** Optional subtitle; if omitted, renders classic crisp 2-line Minecraft toast */
  description?: string;
  /** Custom 32x32 icon/sprite node rendered on the left */
  icon?: React.ReactNode;
  /** Convenience image URL rendered crisp & pixelated at 32x32 */
  iconSrc?: string;
  durationMs?: number;
}

interface ActiveToast extends OreToastOptions {
  id: number;
}

interface OreToastContextValue {
  push: (opts: OreToastOptions) => void;
}

const OreToastContext = createContext<OreToastContextValue | null>(null);

export function OreToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ActiveToast[]>([]);
  const sound = useOreSound();

  const push = useCallback(
    (opts: OreToastOptions) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      sound.play('success');
      setToasts((prev) => [...prev.slice(-3), { ...opts, id }]);
      const ttl = opts.durationMs ?? 3800;
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, ttl);
    },
    [sound]
  );

  return (
    <OreToastContext.Provider value={{ push }}>
      {children}
      <div className="ore-toast-viewport" aria-live="polite">
        {toasts.map((t) => {
          const meta = TOAST_META[t.variant ?? 'task'];
          return (
            <div
              key={t.id}
              className="ore-toast"
              style={{ borderImageSource: `url(${toastFrameImg})` }}
            >
              {t.icon ? (
                t.icon
              ) : t.iconSrc ? (
                <img
                  src={t.iconSrc}
                  alt=""
                  width={32}
                  height={32}
                  draggable={false}
                  className="ore-pixel-crisp"
                  style={{ width: 32, height: 32, objectFit: 'contain', flexShrink: 0 }}
                />
              ) : (
                <OreIcon name="star-gold" size={28} />
              )}
              <div style={{ minWidth: 0, flex: 1, lineHeight: 1.25 }}>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: meta.color,
                    textShadow: '0 2px 0 rgba(0, 0, 0, 0.7)',
                  }}
                >
                  {t.eyebrow ?? meta.defaultEyebrow}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 400,
                    color: '#FFFFFF',
                    textShadow: '0 2px 0 rgba(0, 0, 0, 0.7)',
                    marginTop: 2,
                  }}
                >
                  {t.title}
                </div>
                {t.description && (
                  <div style={{ fontSize: 12, color: '#B8BBC2', marginTop: 2 }}>{t.description}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </OreToastContext.Provider>
  );
}

export function useOreToast(): OreToastContextValue {
  const ctx = useContext(OreToastContext);
  if (!ctx) {
    return { push: () => {} };
  }
  return ctx;
}
