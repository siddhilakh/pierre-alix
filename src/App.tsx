/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ThemeMode } from './types';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { VisitUsSection } from './components/VisitUsSection';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';
import { IntroOverlay } from './components/IntroOverlay';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [forcePlayIntro, setForcePlayIntro] = useState(false);

  // Theme state initialized from localStorage with dark mode preference support
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('bpa_theme_preference');
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
      // Check system preference
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    }
    return 'light';
  });

  // Sync theme changes with DOM and localStorage
  useEffect(() => {
    localStorage.setItem('bpa_theme_preference', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div
      id="app-root"
      className={`min-h-screen relative font-body bg-transparent transition-colors duration-400 selection:bg-[#D97736]/30 selection:text-[#D97736] ${
        theme === 'dark'
          ? 'text-[#F3F4F6]'
          : 'text-[#15202B]'
      }`}
    >
      {/* 
        Full-Page Video Background fixed behind all page content 
        With ultra-thin dynamic semi-transparent theme wash overlay
      */}
      <BackgroundVideo theme={theme} />

      {/* Full-screen intro splash overlay (plays once per session, with replay support) */}
      <IntroOverlay
        theme={theme}
        forcePlay={forcePlayIntro}
        onComplete={() => setForcePlayIntro(false)}
      />

      {/* Sticky Top Header / Navigation Bar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenReservation={() => setIsReservationOpen(true)}
        onReplayIntro={() => {
          try {
            sessionStorage.removeItem('bpa_intro_seen');
          } catch {
            // ignore
          }
          setForcePlayIntro(true);
        }}
      />

      {/* Table Reservation Modal Popup */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        theme={theme}
      />

      {/* Main Page Content - transparent/glass structure so video stays visible on scroll */}
      <main id="main-content" className="relative z-10">
        {/* 1. Hero Section */}
        <Hero theme={theme} />

        {/* 2. About / Artisan Philosophy Section */}
        <AboutSection theme={theme} />

        {/* 3. Menu Sections (Viennoiseries & Bread) */}
        <MenuSection theme={theme} />

        {/* 4. Visit Us Section (Address, Hours, Phone & Map) */}
        <VisitUsSection theme={theme} />
      </main>

      {/* 5. Footer */}
      <Footer
        theme={theme}
        onReplayIntro={() => {
          try {
            sessionStorage.removeItem('bpa_intro_seen');
          } catch {
            // ignore
          }
          setForcePlayIntro(true);
        }}
      />
    </div>
  );
}
