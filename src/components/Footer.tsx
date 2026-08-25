import React from 'react';
import { MapPin, Phone, Instagram, Facebook, Youtube, Play, ArrowUp } from 'lucide-react';
import { Logotype } from './Logotype';
import { ThemeMode } from '../types';
import { BAKERY_INFO } from '../data/bakeryData';

interface FooterProps {
  theme: ThemeMode;
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onReplayIntro }) => {
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className={`relative pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-300 ${
        isDark
          ? 'bg-[#0A1320]/85 border-[#D97736]/20 text-neutral-300'
          : 'bg-[#FAF7F2]/90 border-[#D97736]/15 text-[#1E2E42]'
      } backdrop-blur-md`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-[#D97736]/15">
          {/* Brand Logotype */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a
              id="footer-brand-link"
              href="#hero"
              className="inline-block transition-transform hover:scale-105"
              aria-label="Back to Top"
            >
              <Logotype size="md" theme={theme} id="footer-logotype" />
            </a>
            <p className="mt-3 text-xs tracking-wider uppercase text-[#D97736] font-semibold" style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}>
              Artisan French Bakery • Muswell Hill
            </p>
          </div>

          {/* Contact Details Repeated */}
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left text-sm font-light">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#D97736]/10 text-[#D97736]">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-neutral-400 font-medium">Location</span>
                <span className={isDark ? 'text-neutral-200' : 'text-[#0E1B2F]'}>
                  222 Muswell Hill Broadway, London N10 3SH
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-[#D97736]/10 text-[#D97736]">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-neutral-400 font-medium">Telephone</span>
                <a
                  href={`tel:${BAKERY_INFO.phoneRaw}`}
                  className={`hover:text-[#D97736] transition-colors font-medium ${
                    isDark ? 'text-neutral-200' : 'text-[#0E1B2F]'
                  }`}
                >
                  {BAKERY_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              id="social-instagram"
              href={BAKERY_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
                isDark
                  ? 'border-white/15 text-neutral-200 hover:text-[#C4E8D1] hover:border-[#C4E8D1] hover:bg-white/5'
                  : 'border-[#0E1B2F]/15 text-[#0E1B2F] hover:text-[#D97736] hover:border-[#D97736] hover:bg-black/5'
              }`}
              aria-label="Follow Boulangerie Pierre Alix on Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              id="social-facebook"
              href={BAKERY_INFO.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
                isDark
                  ? 'border-white/15 text-neutral-200 hover:text-[#C4E8D1] hover:border-[#C4E8D1] hover:bg-white/5'
                  : 'border-[#0E1B2F]/15 text-[#0E1B2F] hover:text-[#D97736] hover:border-[#D97736] hover:bg-black/5'
              }`}
              aria-label="Follow Boulangerie Pierre Alix on Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>

            <a
              id="social-youtube"
              href={BAKERY_INFO.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
                isDark
                  ? 'border-white/15 text-neutral-200 hover:text-[#C4E8D1] hover:border-[#C4E8D1] hover:bg-white/5'
                  : 'border-[#0E1B2F]/15 text-[#0E1B2F] hover:text-[#D97736] hover:border-[#D97736] hover:bg-black/5'
              }`}
              aria-label="Subscribe to Boulangerie Pierre Alix on YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>

            <button
              id="scroll-to-top-btn"
              type="button"
              onClick={scrollToTop}
              className={`p-3 rounded-full border ml-2 transition-all duration-300 hover:scale-110 ${
                isDark
                  ? 'border-[#D97736]/40 text-[#D97736] hover:bg-[#D97736]/20'
                  : 'border-[#D97736]/40 text-[#D97736] hover:bg-[#D97736]/10'
              }`}
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>© {new Date().getFullYear()} Boulangerie Pierre Alix. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {onReplayIntro && (
              <button
                id="replay-intro-footer-btn"
                type="button"
                onClick={onReplayIntro}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border transition-all text-[11px] font-medium uppercase tracking-wider ${
                  isDark
                    ? 'border-[#D97736]/30 text-[#C4E8D1] hover:border-[#D97736] hover:bg-[#D97736]/10'
                    : 'border-[#D97736]/30 text-[#B85D22] hover:border-[#D97736] hover:bg-[#D97736]/10'
                }`}
              >
                <Play className="w-3 h-3 text-[#D97736]" />
                <span>Replay Intro Animation</span>
              </button>
            )}
            <span>Handcrafted in Muswell Hill, London</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
