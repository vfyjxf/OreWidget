import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { OreSlotFrame } from '../../base';
import { OreItemSprite } from '../../icons';
import type { OreItemSpriteId } from '../../icons';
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
   OreToastProvider & useOreToast (Minecraft Advancement Made! Banners)
   ========================================================================== */
export interface OreToastOptions {
  eyebrow?: string;
  title: string;
  description?: string;
  item?: OreItemSpriteId;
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
      const ttl = opts.durationMs ?? 3600;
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
        {toasts.map((t) => (
          <div key={t.id} className="ore-toast">
            <OreSlotFrame size={42} interactive={false} style={{ background: '#36383B' }}>
              <OreItemSprite item={t.item ?? 'diamond'} size={26} />
            </OreSlotFrame>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#FFE047', letterSpacing: '0.04em' }}>
                {t.eyebrow ?? 'ADVANCEMENT MADE!'}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#FFFFFF' }}>{t.title}</div>
              {t.description && <div style={{ fontSize: 11.5, color: '#C5C8CE' }}>{t.description}</div>}
            </div>
          </div>
        ))}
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
