import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

export type OreSoundEffect =
  | 'click'
  | 'hover'
  | 'toggleOn'
  | 'toggleOff'
  | 'tab'
  | 'pickup'
  | 'place'
  | 'success'
  | 'error';

export interface OreSoundContextValue {
  enabled: boolean;
  setEnabled: (enabled: boolean) => void;
  volume: number;
  setVolume: (volume: number) => void;
  play: (effect: OreSoundEffect) => void;
}

const OreSoundContext = createContext<OreSoundContextValue | null>(null);

function getAudioContext(ref: React.MutableRefObject<AudioContext | null>): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ref.current) {
    ref.current = new Ctor();
  }
  if (ref.current.state === 'suspended') {
    ref.current.resume().catch(() => {});
  }
  return ref.current;
}

function playTone(
  ctx: AudioContext,
  opts: {
    type?: OscillatorType;
    freqStart: number;
    freqEnd?: number;
    duration: number;
    delay?: number;
    gain: number;
  }
) {
  const now = ctx.currentTime + (opts.delay ?? 0);
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();
  osc.type = opts.type ?? 'square';
  osc.frequency.setValueAtTime(opts.freqStart, now);
  if (opts.freqEnd !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), now + opts.duration);
  }
  gainNode.gain.setValueAtTime(0.0001, now);
  gainNode.gain.linearRampToValueAtTime(opts.gain, now + 0.006);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + opts.duration);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + opts.duration + 0.01);
}

export interface OreSoundProviderProps {
  defaultEnabled?: boolean;
  defaultVolume?: number;
  children: React.ReactNode;
}

export function OreSoundProvider({
  defaultEnabled = true,
  defaultVolume = 0.25,
  children,
}: OreSoundProviderProps) {
  const [enabled, setEnabled] = useState(defaultEnabled);
  const [volume, setVolume] = useState(defaultVolume);
  const ctxRef = useRef<AudioContext | null>(null);

  const play = useCallback(
    (effect: OreSoundEffect) => {
      if (!enabled || volume <= 0) return;
      const ctx = getAudioContext(ctxRef);
      if (!ctx) return;

      const v = Math.min(1, Math.max(0, volume));
      switch (effect) {
        case 'click':
          // Iconic crisp Minecraft UI button click
          playTone(ctx, { type: 'triangle', freqStart: 920, freqEnd: 340, duration: 0.045, gain: 0.26 * v });
          playTone(ctx, { type: 'square', freqStart: 560, freqEnd: 280, duration: 0.032, gain: 0.08 * v });
          break;
        case 'hover':
          playTone(ctx, { type: 'sine', freqStart: 1200, freqEnd: 1450, duration: 0.022, gain: 0.05 * v });
          break;
        case 'toggleOn':
          playTone(ctx, { type: 'square', freqStart: 420, freqEnd: 680, duration: 0.055, gain: 0.14 * v });
          playTone(ctx, { type: 'triangle', freqStart: 780, freqEnd: 940, duration: 0.05, delay: 0.03, gain: 0.12 * v });
          break;
        case 'toggleOff':
          playTone(ctx, { type: 'square', freqStart: 580, freqEnd: 310, duration: 0.055, gain: 0.14 * v });
          break;
        case 'tab':
          playTone(ctx, { type: 'triangle', freqStart: 660, freqEnd: 880, duration: 0.04, gain: 0.14 * v });
          break;
        case 'pickup':
          playTone(ctx, { type: 'triangle', freqStart: 480, freqEnd: 740, duration: 0.05, gain: 0.18 * v });
          break;
        case 'place':
          playTone(ctx, { type: 'triangle', freqStart: 360, freqEnd: 190, duration: 0.06, gain: 0.2 * v });
          break;
        case 'success':
          // Advancement / XP chime arpeggio
          playTone(ctx, { type: 'triangle', freqStart: 523.25, duration: 0.09, delay: 0, gain: 0.18 * v });
          playTone(ctx, { type: 'triangle', freqStart: 659.25, duration: 0.09, delay: 0.075, gain: 0.18 * v });
          playTone(ctx, { type: 'triangle', freqStart: 783.99, duration: 0.11, delay: 0.15, gain: 0.2 * v });
          playTone(ctx, { type: 'triangle', freqStart: 1046.5, duration: 0.24, delay: 0.23, gain: 0.22 * v });
          break;
        case 'error':
          playTone(ctx, { type: 'sawtooth', freqStart: 185, freqEnd: 135, duration: 0.09, gain: 0.15 * v });
          playTone(ctx, { type: 'sawtooth', freqStart: 150, freqEnd: 110, duration: 0.12, delay: 0.08, gain: 0.15 * v });
          break;
      }
    },
    [enabled, volume]
  );

  const value = useMemo(
    () => ({ enabled, setEnabled, volume, setVolume, play }),
    [enabled, volume, play]
  );

  return <OreSoundContext.Provider value={value}>{children}</OreSoundContext.Provider>;
}

export function useOreSound(): OreSoundContextValue {
  const ctx = useContext(OreSoundContext);
  if (!ctx) {
    return {
      enabled: false,
      setEnabled: () => {},
      volume: 0,
      setVolume: () => {},
      play: () => {},
    };
  }
  return ctx;
}
