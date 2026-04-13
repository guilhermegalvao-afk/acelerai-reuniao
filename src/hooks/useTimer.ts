import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

export function useTimer() {
  const incrementTimer = useAppStore(s => s.incrementTimer);

  useEffect(() => {
    const interval = setInterval(incrementTimer, 1000);
    return () => clearInterval(interval);
  }, [incrementTimer]);
}

export function formatTimer(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const mm = `${m < 10 ? '0' : ''}${m}`;
  const ss = `${s < 10 ? '0' : ''}${s}`;
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
