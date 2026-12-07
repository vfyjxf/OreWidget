import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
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
   Bedrock OreUI Toast (default) with optional Classic 9-slice style
   ========================================================================== */
export type OreToastVariant = 'task' | 'goal' | 'challenge' | 'recipe';
export type OreToastSurface = 'ore' | 'classic';

const TOAST_META: Record<OreToastVariant, { defaultEyebrow: string; classicColor: string }> = {
  task: { defaultEyebrow: 'Advancement Made', classicColor: '#FFFF00' },
  goal: { defaultEyebrow: 'Goal Reached', classicColor: '#55FFFF' },
  challenge: { defaultEyebrow: 'Challenge Complete', classicColor: '#FF55FF' },
  recipe: { defaultEyebrow: 'New Recipe Unlocked', classicColor: '#FFFFFF' },
};

export interface OreToastOptions {
  /** 'task' (emerald), 'goal' (accent blue), 'challenge' (realms violet), 'recipe' (gold) */
  variant?: OreToastVariant;
  /** 'ore' (default Bedrock OreUI surface) or 'classic' (Java 9-slice dark frame) */
  surface?: OreToastSurface;
  eyebrow?: string;
  title: string;
  description?: string;
  /** Custom icon/sprite node rendered on the left */
  icon?: React.ReactNode;
  /** Convenience image URL rendered crisp & pixelated at 32x32 */
  iconSrc?: string;
  durationMs?: number;
}

interface ActiveToast extends OreToastOptions {
  id: number;
  ttl: number;
  leaving?: boolean;
}

interface OreToastContextValue {
  push: (opts: OreToastOptions) => void;
  dismiss: (id: number) => void;
}

const TOAST_EXIT_MS = 240;

const OreToastContext = createContext<OreToastContextValue | null>(null);

export function OreToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ActiveToast[]>([]);
  const timersRef = useRef<Map<number, number[]>>(new Map());
  const sound = useOreSound();

  const clearTimers = useCallback((id: number) => {
    const list = timersRef.current.get(id);
    if (!list) return;
    for (const handle of list) window.clearTimeout(handle);
    timersRef.current.delete(id);
  }, []);

  const dismiss = useCallback(
    (id: number) => {
      clearTimers(id);
      setToasts((prev) =>
        prev.map((t) => (t.id === id ? { ...t, leaving: true } : t))
      );
      const removeHandle = window.setTimeout(() => {
        timersRef.current.delete(id);
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, TOAST_EXIT_MS);
      timersRef.current.set(id, [removeHandle]);
    },
    [clearTimers]
  );

  useEffect(() => {
    return () => {
      for (const list of timersRef.current.values()) {
        for (const handle of list) window.clearTimeout(handle);
      }
      timersRef.current.clear();
    };
  }, []);

  const push = useCallback(
    (opts: OreToastOptions) => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      const ttl = opts.durationMs ?? 3800;
      sound.play('success');
      setToasts((prev) => [...prev.slice(-3), { ...opts, id, ttl }]);
      const leaveHandle = window.setTimeout(() => {
        dismiss(id);
      }, ttl);
      timersRef.current.set(id, [leaveHandle]);
    },
    [sound, dismiss]
  );

  return (
    <OreToastContext.Provider value={{ push, dismiss }}>
      {children}
      <div className="ore-toast-viewport" aria-live="polite">
        {toasts.map((t) => {
          const variant = t.variant ?? 'task';
          const surface = t.surface ?? 'ore';
          const meta = TOAST_META[variant];
          const leavingClass = t.leaving ? ' ore-toast--leaving' : '';
          const iconNode = t.icon ? (
            t.icon
          ) : t.iconSrc ? (
            <img
              src={t.iconSrc}
              alt=""
              width={32}
              height={32}
              draggable={false}
              className="ore-pixel-crisp"
              style={{ width: 32, height: 32, objectFit: 'contain', display: 'block', flexShrink: 0 }}
            />
          ) : (
            <OreIcon name="star-gold" size={24} />
          );

          if (surface === 'classic') {
            return (
              <div
                key={t.id}
                className={`ore-toast ore-toast--classic${leavingClass}`}
                style={{ borderImageSource: `url(${toastFrameImg})` }}
              >
                {iconNode}
                <div style={{ minWidth: 0, flex: 1, lineHeight: 1.25 }}>
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: meta.classicColor,
                      textShadow: '0 2px 0 rgba(0, 0, 0, 0.7)',
                    }}
                  >
                    {t.eyebrow ?? meta.defaultEyebrow}
                  </div>
                  <div
                    style={{
                      fontSize: 13.5,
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
          }

          return (
            <div
              key={t.id}
              role="status"
              className={`ore-toast ore-toast--ore ore-toast--${variant}${leavingClass}`}
            >
              <div className="ore-toast__slot">{iconNode}</div>
              <div className="ore-toast__body">
                <div className="ore-toast__eyebrow">{t.eyebrow ?? meta.defaultEyebrow}</div>
                <div className="ore-toast__title">{t.title}</div>
                {t.description && <div className="ore-toast__desc">{t.description}</div>}
              </div>
              <button
                type="button"
                className="ore-toast__close"
                aria-label="Dismiss notification"
                onClick={() => dismiss(t.id)}
              >
                <OreIcon name="close" size={11} />
              </button>
              <span
                className="ore-toast__timer"
                aria-hidden="true"
                style={{ animationDuration: `${t.ttl}ms` }}
              />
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
    return { push: () => {}, dismiss: () => {} };
  }
  return ctx;
}
