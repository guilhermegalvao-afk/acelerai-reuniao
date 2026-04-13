import { useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';

export function useKeyboard() {
  const nextSlide = useAppStore(s => s.nextSlide);
  const prevSlide = useAppStore(s => s.prevSlide);

  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) return;

      if (e.key === 'ArrowRight' || e.key === 'Enter') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    }

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [nextSlide, prevSlide]);
}
