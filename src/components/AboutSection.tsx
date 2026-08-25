import React from 'react';
import { motion } from 'motion/react';
import { Award, Sparkles, Clock, Flame } from 'lucide-react';
import { ThemeMode } from '../types';
import { PHILOSOPHY_PILLARS } from '../data/bakeryData';

interface AboutSectionProps {
  theme: ThemeMode;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Image with artisan framing */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-5 relative"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Ambient decorative backdrop accent */}
            <div
              className={`absolute -inset-4 rounded-3xl transform -rotate-2 transition-all duration-500 ${
                isDark ? 'bg-[#152642]/60 border border-[#D97736]/20' : 'bg-[#D97736]/10 border border-[#D97736]/15'
              }`}
            />

            {/* Main artisan photo */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-black/5 aspect-[4/5] group">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85"
                alt="Artisan French baker scoring sourdough loaves before stone hearth baking"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle gradient vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Floating badge inside image */}
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl backdrop-blur-md bg-black/40 border border-white/15 text-white">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#C4E8D1] font-semibold">
                  <Award className="w-4 h-4 text-[#D97736]" />
                  <span>100% French Label Rouge</span>
                </div>
                <p className="text-xs text-neutral-200 mt-1 font-normal">
                  Milled from pure heritage wheat in traditional French stone mills.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Editorial story & philosophy */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Section Eyebrow */}
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D97736] mb-3">
            <Sparkles className="w-4 h-4" />
            <span style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>Our Artisan Heritage</span>
          </div>

          {/* Heading */}
          <h2
            className={`font-cormorant text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight mb-6 ${
              isDark ? 'text-[#FAF7F2]' : 'text-[#0E1B2F]'
            }`}
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Rooted in French Tradition, <br />
            <span className="italic font-normal text-[#D97736]">Baked Fresh in Muswell Hill.</span>
          </h2>

          {/* Core Philosophy: 2-3 sentence description */}
          <div
            className={`space-y-4 text-base sm:text-lg leading-relaxed ${
              isDark ? 'text-neutral-300' : 'text-[#28384D]'
            }`}
          >
            <p className="font-light">
              At <strong>Boulangerie Pierre Alix</strong>, every loaf and pastry is crafted using time-honoured French artisan methods, slow natural fermentation, and certified <em>Label Rouge</em> flour imported directly from France.
            </p>
            <p className="font-light">
              We bake from scratch every single morning in Muswell Hill, pairing authentic sourdough levain with Normandy PDO butter to create authentic textures, crisp golden crusts, and delicate buttery layers.
            </p>
          </div>

          {/* Three Key Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-[#D97736]/20">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl transition-all duration-300 border ${
                  isDark
                    ? 'bg-[#152642]/50 border-white/5 hover:border-[#D97736]/30'
                    : 'bg-white/60 border-black/5 hover:border-[#D97736]/30'
                }`}
              >
                <div className="text-xs uppercase tracking-widest text-[#D97736] font-semibold mb-1" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                  {pillar.subtitle}
                </div>
                <h3
                  className={`text-sm font-semibold mb-1 ${
                    isDark ? 'text-white' : 'text-[#0E1B2F]'
                  }`}
                >
                  {pillar.title}
                </h3>
                <p className="text-xs text-neutral-400 dark:text-neutral-400 font-light leading-normal">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
