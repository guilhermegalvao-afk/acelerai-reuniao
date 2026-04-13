import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

export function useKeyboard() {
  const nextSlide = useAppStore(s => s.nextSlide);
  const prevSlide = useAppStore(s => s.prevSlide);

  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      const el = e.target;
      if (
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        el instanceof HTMLSelectElement
      ) return;

      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    }

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [nextSlide, prevSlide]);
}
