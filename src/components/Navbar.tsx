import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Phone, UtensilsCrossed } from 'lucide-react';
import { Logotype } from './Logotype';
import { ThemeMode } from '../types';
import { BAKERY_INFO } from '../data/bakeryData';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenReservation: () => void;
  onReplayIntro?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenReservation,
  onReplayIntro,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Viennoiseries', href: '#menu-viennoiseries' },
    { name: 'Bread', href: '#menu-bread' },
    { name: 'Visit Us', href: '#visit-us' },
  ];

  const isDark = theme === 'dark';

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'bg-[#0E1B2F]/85 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.4)] py-2.5 border-b border-[#D97736]/20'
            : 'bg-[#FAF7F2]/85 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.06)] py-2.5 border-b border-[#D97736]/15'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Top-Left Logotype */}
          <a
            id="brand-logo-link"
            href="#hero"
            onClick={(e) => {
              if (window.scrollY < 80 && onReplayIntro) {
                e.preventDefault();
                onReplayIntro();
              }
            }}
            className="flex items-center group transition-transform duration-200 hover:scale-[1.02] focus:outline-none"
            aria-label="Boulangerie Pierre Alix - Home"
          >
            <Logotype
              size={scrolled ? 'sm' : 'md'}
              theme={theme}
              variant="adaptive"
              id="header-logotype"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav
            id="desktop-navigation"
            aria-label="Main Navigation"
            className="hidden md:flex items-center space-x-1 lg:space-x-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                href={link.href}
                className={`px-3.5 py-2 text-sm font-medium tracking-wider uppercase transition-all duration-200 rounded-full ${
                  isDark
                    ? 'text-neutral-300 hover:text-[#C4E8D1] hover:bg-white/5'
                    : 'text-[#0E1B2F]/80 hover:text-[#D97736] hover:bg-[#0E1B2F]/5'
                }`}
                style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Actions: Theme Toggle & Quick Action */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Reserve Table Button on Desktop */}
            <button
              id="nav-reserve-table-btn"
              type="button"
              onClick={onOpenReservation}
              className={`hidden sm:inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 border shadow-sm transform hover:scale-[1.03] active:scale-[0.98] ${
                isDark
                  ? 'border-[#D97736]/60 text-white bg-[#D97736] hover:bg-[#B85D22]'
                  : 'border-[#D97736]/60 text-white bg-[#D97736] hover:bg-[#B85D22]'
              }`}
              style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
            >
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>Reserve Table</span>
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              id="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              className={`p-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#D97736] ${
                isDark
                  ? 'bg-white/10 text-amber-300 hover:bg-white/20 hover:text-amber-200 border border-white/10'
                  : 'bg-[#0E1B2F]/5 text-[#0E1B2F] hover:bg-[#0E1B2F]/10 hover:text-[#D97736] border border-[#0E1B2F]/10'
              }`}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? (
                <Sun className="w-5 h-5 transition-transform duration-300 rotate-0 hover:rotate-45" />
              ) : (
                <Moon className="w-5 h-5 transition-transform duration-300 rotate-0 hover:-rotate-12" />
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-full transition-colors ${
                isDark
                  ? 'text-[#FAF7F2] hover:bg-white/10'
                  : 'text-[#0E1B2F] hover:bg-[#0E1B2F]/10'
              }`}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-panel"
            className={`md:hidden mt-3 p-4 rounded-2xl border transition-all duration-300 ${
              isDark
                ? 'bg-[#0E1B2F]/95 border-[#D97736]/30 shadow-2xl backdrop-blur-lg'
                : 'bg-[#FAF7F2]/95 border-[#D97736]/20 shadow-xl backdrop-blur-lg'
            }`}
          >
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium tracking-wider uppercase transition-colors ${
                    isDark
                      ? 'text-neutral-200 hover:text-[#C4E8D1] hover:bg-white/5'
                      : 'text-[#0E1B2F] hover:text-[#D97736] hover:bg-[#0E1B2F]/5'
                  }`}
                  style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-neutral-500/20 flex flex-col space-y-2">
                <button
                  id="mobile-reserve-table-btn"
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold bg-[#D97736] text-white hover:bg-[#B85D22] shadow-md transition-colors"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Reserve a Table</span>
                </button>
                <a
                  href={`tel:${BAKERY_INFO.phoneRaw}`}
                  className="flex items-center justify-center space-x-2 text-xs text-[#D97736] px-4 py-2 font-medium"
                >
                  <Phone className="w-4 h-4" />
                  <span>{BAKERY_INFO.phone}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
