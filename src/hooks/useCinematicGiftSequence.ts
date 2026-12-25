import { useCallback, useEffect, useRef, useState } from 'react';
import { WrappingStyleId } from '../types/gift';

export type RevealStage = 'floating' | 'shaking' | 'untying' | 'opening' | 'revealed';

const STYLE_TIMINGS: Record<WrappingStyleId, { shakeMs: number; untieMs: number; openMs: number }> = {
  'classic-red': { shakeMs: 420, untieMs: 360, openMs: 380 },
  'golden-celebration': { shakeMs: 480, untieMs: 420, openMs: 420 },
  'emerald-magic': { shakeMs: 450, untieMs: 400, openMs: 400 },
  'snowflake-silver': { shakeMs: 390, untieMs: 350, openMs: 360 },
  'candy-cane': { shakeMs: 350, untieMs: 320, openMs: 340 },
};

export function useCinematicGiftSequence(options: {
  styleId: WrappingStyleId;
  message: string;
  autoStart?: boolean;
  reducedMotion?: boolean;
  onOpened?: () => void;
}) {
  const { styleId, message, autoStart = false, reducedMotion = false, onOpened } = options;

  const [stage, setStage] = useState<RevealStage>(() =>
    autoStart ? (reducedMotion ? 'revealed' : 'shaking') : 'floating'
  );
  const [visibleChars, setVisibleChars] = useState<number>(() =>
    reducedMotion && autoStart ? message.length : 0
  );

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const startSequence = useCallback(() => {
    clearAllTimers();

    if (reducedMotion) {
      setStage('revealed');
      setVisibleChars(message.length);
      onOpened?.();
      return;
    }

    const timing = STYLE_TIMINGS[styleId];
    setVisibleChars(0);
    setStage('shaking');

    const t1 = window.setTimeout(() => {
      setStage('untying');
    }, timing.shakeMs);

    const t2 = window.setTimeout(() => {
      setStage('opening');
      onOpened?.();
    }, timing.shakeMs + timing.untieMs);

    const t3 = window.setTimeout(() => {
      setStage('revealed');
    }, timing.shakeMs + timing.untieMs + timing.openMs);

    timersRef.current = [t1, t2, t3];
  }, [clearAllTimers, message.length, onOpened, reducedMotion, styleId]);

  useEffect(() => {
    if (autoStart) {
      startSequence();
    } else {
      clearAllTimers();
      setStage('floating');
      setVisibleChars(0);
    }
    return clearAllTimers;
  }, [autoStart, message, styleId, startSequence, clearAllTimers]);

  // Smooth letter-by-letter reveal once stage reaches 'revealed'
  useEffect(() => {
    if (stage !== 'revealed') return;
    if (reducedMotion) {
      setVisibleChars(message.length);
      return;
    }
    if (visibleChars >= message.length) return;

    const stepSize = message.length > 220 ? 3 : 2;
    const intervalId = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= message.length) {
          window.clearInterval(intervalId);
          return prev;
        }
        return Math.min(message.length, prev + stepSize);
      });
    }, 18);

    return () => window.clearInterval(intervalId);
  }, [stage, message.length, reducedMotion, visibleChars]);

  const skipToFull = useCallback(() => {
    clearAllTimers();
    setStage('revealed');
    setVisibleChars(message.length);
  }, [clearAllTimers, message.length]);

  return {
    stage,
    visibleText: message.slice(0, visibleChars),
    isTextComplete: visibleChars >= message.length,
    startSequence,
    skipToFull,
  };
}
