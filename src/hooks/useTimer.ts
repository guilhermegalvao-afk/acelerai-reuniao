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
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}
