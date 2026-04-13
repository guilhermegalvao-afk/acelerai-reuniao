import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { TOTAL_SLIDES } from '@/data/phases';

export function BottomBar() {
  const currentSlide = useAppStore(s => s.currentSlide);
  const nextSlide = useAppStore(s => s.nextSlide);
  const prevSlide = useAppStore(s => s.prevSlide);

  return (
    <div className="
      fixed bottom-0 left-0 right-0 lg:left-[260px]
      h-14 md:h-14 max-md:h-[52px]
      z-50
      bg-gradient-to-t from-[rgba(10,10,16,.98)] to-[rgba(8,8,14,.96)]
      backdrop-blur-[40px]
      border-t border-[rgba(255,255,255,.04)]
      flex items-center justify-between
      px-5 lg:px-6
      shadow-[0_-4px_24px_rgba(0,0,0,.4)]
    ">
      {/* Gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,0,88,.15)] to-transparent" />

      {/* Back button */}
      <motion.button
        whileHover={{ x: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={prevSlide}
        disabled={currentSlide === 0}
        className="
          font-display font-bold text-[11px] tracking-[.1em] uppercase
          text-g3 bg-transparent border border-[rgba(255,255,255,.06)]
          py-2 px-4 rounded-lg cursor-pointer
          transition-all duration-200
          hover:text-g1 hover:border-[rgba(255,255,255,.12)]
          disabled:opacity-20 disabled:cursor-not-allowed
        "
      >
        ← Anterior
      </motion.button>

      {/* Slide counter */}
      <div className="font-display font-bold text-[10px] tracking-[.14em] uppercase text-g3">
        Slide {currentSlide + 1} / {TOTAL_SLIDES}
      </div>

      {/* Next button */}
      <motion.button
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.97 }}
        onClick={nextSlide}
        disabled={currentSlide === TOTAL_SLIDES - 1}
        className="
          font-display font-extrabold text-[12px] tracking-[.12em] uppercase
          text-white
          bg-gradient-to-r from-pk to-pk2
          border-none
          py-2.5 px-6 rounded-xl cursor-pointer
          transition-all duration-200
          shadow-[0_2px_20px_rgba(255,0,88,.3)]
          hover:shadow-[0_4px_28px_rgba(255,0,88,.45)]
          disabled:opacity-30 disabled:cursor-not-allowed
        "
      >
        Próximo →
      </motion.button>
    </div>
  );
}
