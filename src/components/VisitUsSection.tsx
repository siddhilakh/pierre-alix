import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { ThemeMode } from '../types';
import { BAKERY_INFO, OPENING_HOURS } from '../data/bakeryData';

interface VisitUsSectionProps {
  theme: ThemeMode;
}

export const VisitUsSection: React.FC<VisitUsSectionProps> = ({ theme }) => {
  const [copied, setCopied] = useState(false);
  const isDark = theme === 'dark';

  const copyAddress = () => {
    navigator.clipboard.writeText(BAKERY_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="visit-us"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-16"
    >
      <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D97736] mb-3"
          style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
        >
          <MapPin className="w-4 h-4" />
          <span>Muswell Hill Broadway</span>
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
          Visit Our Bakery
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
          Join us in the heart of Muswell Hill for morning baguettes, fresh croissants, and artisan sourdough straight from our ovens.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Contact, Address & Hours Cards (Left Column) */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 flex flex-col justify-between space-y-6"
        >
          {/* Address Card */}
          <div
            id="bakery-address-card"
            className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 backdrop-blur-md ${
              isDark
                ? 'bg-[#152642]/70 border-[#D97736]/25 shadow-xl'
                : 'bg-white/80 border-[#D97736]/20 shadow-md'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#D97736]/15 text-[#D97736] shrink-0 border border-[#D97736]/30">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="flex-grow">
                <div
                  className="text-xs uppercase tracking-widest font-semibold text-[#D97736] mb-1"
                  style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
                >
                  Bakery Address
                </div>
                <h3
                  className={`text-lg font-bold mb-1.5 ${
                    isDark ? 'text-white' : 'text-[#0E1B2F]'
                  }`}
                >
                  {BAKERY_INFO.name}
                </h3>
                <address className="not-italic text-sm sm:text-base leading-relaxed text-neutral-300 dark:text-neutral-300 font-light mb-4">
                  <p className={isDark ? 'text-neutral-200' : 'text-[#28384D]'}>
                    222 Muswell Hill Broadway
                  </p>
                  <p className={isDark ? 'text-neutral-300' : 'text-[#506277]'}>
                    Muswell Hill, London N10 3SH
                  </p>
                  <p className="text-xs text-neutral-400">United Kingdom</p>
                </address>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#D97736]/15">
                  <a
                    id="directions-link"
                    href={BAKERY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#D97736] hover:bg-[#B85D22] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions</span>
                  </a>

                  <button
                    id="copy-address-btn"
                    type="button"
                    onClick={copyAddress}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                      isDark
                        ? 'border-white/15 text-neutral-300 hover:bg-white/10'
                        : 'border-black/10 text-[#0E1B2F] hover:bg-black/5'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Phone & Contact Card */}
          <div
            id="bakery-phone-card"
            className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 backdrop-blur-md ${
              isDark
                ? 'bg-[#152642]/70 border-[#D97736]/25 shadow-xl'
                : 'bg-white/80 border-[#D97736]/20 shadow-md'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#D97736]/15 text-[#D97736] shrink-0 border border-[#D97736]/30">
                <Phone className="w-6 h-6" />
              </div>
              <div className="flex-grow">
                <div
                  className="text-xs uppercase tracking-widest font-semibold text-[#D97736] mb-1"
                  style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
                >
                  Telephone Orders &amp; Enquiries
                </div>
                <a
                  id="phone-link"
                  href={`tel:${BAKERY_INFO.phoneRaw}`}
                  className={`text-xl font-bold transition-colors hover:text-[#D97736] block mb-1 ${
                    isDark ? 'text-white' : 'text-[#0E1B2F]'
                  }`}
                >
                  {BAKERY_INFO.phone}
                </a>
                <p className="text-xs text-neutral-400 font-light">
                  Call ahead to reserve daily sourdough loaves and pastry boxes.
                </p>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div
            id="bakery-hours-card"
            className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 backdrop-blur-md ${
              isDark
                ? 'bg-[#152642]/70 border-[#D97736]/25 shadow-xl'
                : 'bg-white/80 border-[#D97736]/20 shadow-md'
            }`}
          >
            <div className="flex items-center gap-2.5 mb-4">
              <Clock className="w-5 h-5 text-[#D97736]" />
              <h3
                className={`text-sm font-semibold uppercase tracking-wider ${
                  isDark ? 'text-white' : 'text-[#0E1B2F]'
                }`}
                style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
              >
                Bakery Hours
              </h3>
            </div>

            <div className="space-y-3">
              {OPENING_HOURS.map((slot, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-sm sm:text-base py-1.5 border-b border-[#D97736]/10 last:border-0 last:pb-0"
                >
                  <span className={`font-medium ${isDark ? 'text-neutral-200' : 'text-[#28384D]'}`}>
                    {slot.days}
                  </span>
                  <span className="font-semibold text-[#D97736] tracking-wide">
                    {slot.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Embedded Google Map iframe (Right Column) */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-7 flex flex-col"
        >
          <div
            id="map-container"
            className={`relative w-full h-[380px] sm:h-[480px] lg:h-full rounded-2xl overflow-hidden border shadow-xl backdrop-blur-md flex flex-col ${
              isDark
                ? 'bg-[#152642]/70 border-[#D97736]/25'
                : 'bg-white/80 border-[#D97736]/20'
            }`}
          >
            {/* Top map toolbar */}
            <div className="p-3 px-4 flex items-center justify-between border-b border-[#D97736]/20 bg-black/10 backdrop-blur-sm z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-medium text-[#D97736]">
                  222 Muswell Hill Broadway
                </span>
              </div>
              <a
                href={BAKERY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#D97736] hover:underline flex items-center gap-1"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Google Map iframe */}
            <iframe
              id="google-maps-iframe"
              title="Boulangerie Pierre Alix Location - 222 Muswell Hill Broadway, London N10 3SH"
              src="https://maps.google.com/maps?q=222+Muswell+Hill+Broadway,+Muswell+Hill,+London+N10+3SH,+UK&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '340px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="flex-grow w-full h-full filter contrast-105"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
