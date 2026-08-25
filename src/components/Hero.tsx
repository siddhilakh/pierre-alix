import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeroProps {
  theme: ThemeMode;
}

export const Hero: React.FC<HeroProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden"
    >
      {/* Decorative ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[350px] rounded-full blur-3xl opacity-30 transition-all duration-700"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(217,119,54,0.35) 0%, rgba(196,232,209,0.15) 50%, transparent 80%)'
            : 'radial-gradient(circle, rgba(217,119,54,0.25) 0%, rgba(244,239,230,0.4) 60%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Subtle artisanal pill badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] mb-6 border transition-colors ${
            isDark
              ? 'bg-[#152642]/80 text-[#C4E8D1] border-[#C4E8D1]/30 backdrop-blur-md shadow-sm'
              : 'bg-white/80 text-[#0E1B2F] border-[#D97736]/30 backdrop-blur-md shadow-sm'
          }`}
          style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D97736]" />
          <span>London N10 • Muswell Hill</span>
        </motion.div>

        {/* Tagline in loose hand-painted brush font */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="flex flex-col items-center mb-5"
        >
          <h1
            id="hero-title"
            className={`font-brush font-bold text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight leading-none text-center transform -rotate-1 ${
              isDark
                ? 'text-[#C4E8D1] drop-shadow-[0_4px_24px_rgba(196,232,209,0.25)]'
                : 'text-[#0E1B2F] drop-shadow-sm'
            }`}
            style={{
              fontFamily: "'Caveat', 'Kalam', cursive",
            }}
          >
            Boulangerie Pierre Alix
          </h1>
          <span
            className="font-caps text-xs sm:text-sm md:text-base tracking-[0.35em] uppercase font-semibold text-[#D97736] mt-2 sm:mt-3"
            style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
          >
            ARTISAN FRANÇAIS • MUSWELL HILL
          </span>
        </motion.div>

        {/* One-line subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
          id="hero-subtitle"
          className={`font-cormorant text-xl sm:text-2xl md:text-3xl max-w-2xl text-center italic font-normal leading-relaxed mb-8 sm:mb-10 ${
            isDark ? 'text-neutral-200' : 'text-[#203147]'
          }`}
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Artisan French pastries &amp; bread, baked fresh daily in Muswell Hill.
        </motion.p>

        {/* CTAs and Fresh Batch Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Primary CTA */}
          <a
            id="hero-menu-cta"
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold uppercase tracking-[0.18em] text-white bg-[#D97736] hover:bg-[#B85D22] shadow-[0_8px_25px_rgba(217,119,54,0.35)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D97736]"
            style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
          >
            <span>Explore The Menu</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Secondary CTA */}
          <a
            id="hero-visit-cta"
            href="#visit-us"
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold uppercase tracking-[0.18em] transition-all duration-300 border backdrop-blur-md ${
              isDark
                ? 'border-white/20 text-white bg-white/5 hover:bg-white/10 hover:border-white/40'
                : 'border-[#0E1B2F]/20 text-[#0E1B2F] bg-white/70 hover:bg-white hover:border-[#0E1B2F]/40 shadow-sm'
            }`}
            style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
          >
            <span>Visit Bakery</span>
          </a>
        </motion.div>

        {/* Oven Hours & Freshness Stamp */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className={`mt-10 sm:mt-14 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm transition-colors border ${
            isDark
              ? 'bg-[#152642]/60 border-white/10 text-neutral-300'
              : 'bg-white/60 border-black/5 text-[#415165]'
          }`}
        >
          <Clock className="w-4 h-4 text-[#D97736]" />
          <span>Fresh morning bake out of the ovens from <strong>08:00 AM</strong></span>
        </motion.div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 0.7, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
        }}
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs tracking-widest uppercase transition-opacity hover:opacity-100 ${
          isDark ? 'text-neutral-400' : 'text-[#0E1B2F]/60'
        }`}
        style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
        aria-label="Scroll down to About section"
      >
        <span className="text-[10px]">Scroll</span>
        <ChevronDown className="w-4 h-4 text-[#D97736]" />
      </motion.a>
    </section>
  );
};
