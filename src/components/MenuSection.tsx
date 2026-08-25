import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Croissant, Wheat, Flame } from 'lucide-react';
import { ThemeMode } from '../types';
import { VIENNOISERIES, BREADS } from '../data/bakeryData';
import { MenuItemCard } from './MenuItemCard';

interface MenuSectionProps {
  theme: ThemeMode;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section id="menu" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Menu Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D97736] mb-3"
          style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
        >
          <Sparkles className="w-4 h-4" />
          <span>Handcrafted Daily in London N10</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`font-cormorant text-4xl sm:text-5xl md:text-6xl font-semibold mb-4 ${
            isDark ? 'text-[#FAF7F2]' : 'text-[#0E1B2F]'
          }`}
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Our Signature Bakes
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`text-base sm:text-lg font-light leading-relaxed ${
            isDark ? 'text-neutral-300' : 'text-[#3E4F63]'
          }`}
        >
          Each item is baked every morning using certified French Label Rouge flour, slow levain fermentation, and pure Normandy PDO butter.
        </motion.p>
      </div>

      {/* ========================================================================= */}
      {/* 1. VIENNOISERIES */}
      {/* ========================================================================= */}
      <div id="menu-viennoiseries" className="mb-20 sm:mb-28 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#D97736]/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#D97736]/15 text-[#D97736] border border-[#D97736]/30">
              <Croissant className="w-6 h-6" />
            </div>
            <div>
              <span
                className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D97736]"
                style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
              >
                Artisan Lamination
              </span>
              <h3
                className={`font-cormorant text-3xl sm:text-4xl font-semibold leading-tight ${
                  isDark ? 'text-white' : 'text-[#0E1B2F]'
                }`}
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Viennoiseries
              </h3>
            </div>
          </div>
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium mt-3 sm:mt-0 transition-colors shadow-sm ${
              isDark
                ? 'bg-[#152642]/90 text-[#F5E6D3] border border-[#D97736]/40'
                : 'bg-white/95 text-[#0E1B2F] border border-[#D97736]/35'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#D97736] shrink-0" />
            <span className="font-medium tracking-wide">
              Rolled with 84% butterfat Normandy butter • 3-day lamination process
            </span>
          </div>
        </div>

        {/* 3 Viennoiserie Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {VIENNOISERIES.map((item, index) => (
            <MenuItemCard
              key={item.id}
              item={item}
              index={index}
              theme={theme}
            />
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. BREAD */}
      {/* ========================================================================= */}
      <div id="menu-bread" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#D97736]/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#D97736]/15 text-[#D97736] border border-[#D97736]/30">
              <Wheat className="w-6 h-6" />
            </div>
            <div>
              <span
                className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D97736]"
                style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
              >
                Stone-Hearth Fermentation
              </span>
              <h3
                className={`font-cormorant text-3xl sm:text-4xl font-semibold leading-tight ${
                  isDark ? 'text-white' : 'text-[#0E1B2F]'
                }`}
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Bread
              </h3>
            </div>
          </div>
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium mt-3 sm:mt-0 transition-colors shadow-sm ${
              isDark
                ? 'bg-[#152642]/90 text-[#F5E6D3] border border-[#D97736]/40'
                : 'bg-white/95 text-[#0E1B2F] border border-[#D97736]/35'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-[#D97736] shrink-0" />
            <span className="font-medium tracking-wide">
              Naturally leavened with wild starter • Stone baked for exceptional crust
            </span>
          </div>
        </div>

        {/* 3 Bread Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {BREADS.map((item, index) => (
            <MenuItemCard
              key={item.id}
              item={item}
              index={index}
              theme={theme}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
