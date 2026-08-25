import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeMode } from '../types';

interface IntroOverlayProps {
  theme: ThemeMode;
  forcePlay?: boolean;
  onComplete?: () => void;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({
  theme,
  forcePlay = false,
  onComplete,
}) => {
  // Always show on page load so user can see and enjoy the intro animation
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [phase, setPhase] = useState<'writing' | 'subline' | 'pause' | 'fadeOut'>('writing');
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const isDark = theme === 'dark';

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  const finishIntro = useCallback(() => {
    clearAllTimers();
    setPhase('fadeOut');

    const exitTimer = setTimeout(() => {
      setIsVisible(false);
      onComplete?.();
    }, 600); // Smooth fade-out duration
    timersRef.current.push(exitTimer);
  }, [onComplete]);

  // Handle forcePlay replay trigger
  useEffect(() => {
    if (forcePlay) {
      clearAllTimers();
      setIsVisible(true);
      setPhase('writing');
    }
  }, [forcePlay]);

  // Main Intro Sequence
  useEffect(() => {
    if (!isVisible) return;

    clearAllTimers();
    setPhase('writing');

    // 1. "Pierre Alix" handwriting sweep (1.5s)
    // 2. At 1.45s: "BOULANGERIE" slides up and fades in
    const t1 = setTimeout(() => {
      setPhase('subline');
    }, 1450);
    timersRef.current.push(t1);

    // 3. At 2.0s: Both are fully revealed; brief 0.5s pause
    const t2 = setTimeout(() => {
      setPhase('pause');
    }, 2000);
    timersRef.current.push(t2);

    // 4. At 2.55s: Start smooth fade out of the entire overlay
    const t3 = setTimeout(() => {
      finishIntro();
    }, 2550);
    timersRef.current.push(t3);

    // Keyboard listener to skip intro (ESC, Space, Enter)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearAllTimers();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isVisible, finishIntro]);

  if (!isVisible) return null;

  return (
    <AnimatePresence mode="wait">
      {phase !== 'fadeOut' ? (
        <motion.div
          key="artisan-intro-overlay"
          id="intro-splash-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          onClick={finishIntro}
          className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center select-none cursor-pointer transition-colors duration-500 px-6 ${
            isDark ? 'bg-[#0E1B2F]' : 'bg-[#FAF7F2]'
          }`}
          style={{ position: 'fixed', inset: 0 }}
          role="dialog"
          aria-label="Artisan Bakery Intro Screen — Click or tap anywhere to skip"
        >
          {/* Ambient subtle background glow */}
          <div
            className="pointer-events-none absolute w-[340px] sm:w-[500px] h-[340px] sm:h-[500px] rounded-full blur-3xl opacity-20 transition-all duration-700"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(217,119,54,0.4) 0%, rgba(196,232,209,0.2) 50%, transparent 80%)'
                : 'radial-gradient(circle, rgba(217,119,54,0.3) 0%, rgba(244,239,230,0.5) 60%, transparent 80%)',
            }}
          />

          {/* Central Logo Container */}
          <div className="relative flex flex-col items-center justify-center text-center max-w-2xl mx-auto pointer-events-none z-10">
            
            {/* Step 1: "Pierre Alix" Live Brush Script Write-on */}
            <div className="relative overflow-hidden py-3 px-4 sm:px-6">
              <motion.div
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{
                  duration: 1.45,
                  ease: [0.25, 0.1, 0.25, 1], // Natural handwriting stroke curve
                }}
                className="relative inline-block transform -rotate-1"
              >
                <h1
                  className={`font-brush font-bold tracking-tight inline-block text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none ${
                    isDark
                      ? 'text-[#C4E8D1] drop-shadow-[0_4px_28px_rgba(196,232,209,0.35)]'
                      : 'text-[#0E1B2F] drop-shadow-[0_4px_18px_rgba(14,27,47,0.12)]'
                  }`}
                  style={{
                    fontFamily: "'Caveat', 'Kalam', 'Give You Glory', cursive",
                    letterSpacing: '-0.015em',
                  }}
                >
                  Pierre Alix
                </h1>
              </motion.div>

              {/* Calligraphy brush nib light that tracks along as letters are written */}
              <motion.div
                initial={{ left: '0%', opacity: 0 }}
                animate={{
                  left: ['0%', '100%'],
                  opacity: [0, 0.95, 1, 0],
                }}
                transition={{
                  duration: 1.45,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="absolute top-1/2 -translate-y-1/2 w-8 sm:w-12 h-24 pointer-events-none bg-gradient-to-r from-transparent via-[#D97736]/60 to-transparent blur-md"
              />
            </div>

            {/* Step 2: "BOULANGERIE" slides gently up beneath the name */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{
                opacity: phase === 'writing' ? 0 : 1,
                y: phase === 'writing' ? 16 : 0,
              }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-2 sm:mt-3 flex items-center justify-center space-x-3 sm:space-x-4"
            >
              <div className="h-[1.5px] w-6 sm:w-12 bg-[#D97736]/40" />
              <span
                className="font-caps font-bold uppercase text-xs sm:text-sm md:text-base tracking-[0.38em] sm:tracking-[0.48em] text-[#D97736]"
                style={{
                  fontFamily: "'Montserrat', system-ui, sans-serif",
                }}
              >
                BOULANGERIE
              </span>
              <div className="h-[1.5px] w-6 sm:w-12 bg-[#D97736]/40" />
            </motion.div>

            {/* Artisan Location: Muswell Hill • London */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: phase === 'writing' ? 0 : 0.8,
              }}
              transition={{
                duration: 0.4,
                delay: 0.1,
              }}
              className="mt-3 sm:mt-4"
            >
              <span className="text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-neutral-400">
                Muswell Hill • London
              </span>
            </motion.div>
          </div>

          {/* Tap / Click to skip hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="absolute bottom-8 sm:bottom-10 text-[11px] font-medium tracking-widest uppercase text-neutral-400 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-neutral-500/20 bg-black/5 dark:bg-white/5 backdrop-blur-sm"
          >
            <span>Click or tap anywhere to skip</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
