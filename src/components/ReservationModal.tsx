import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Calendar,
  Clock,
  Users,
  UtensilsCrossed,
  CheckCircle2,
  Phone,
  Mail,
  User,
  Sparkles,
  MapPin,
  CalendarPlus,
} from 'lucide-react';
import { ThemeMode, TableReservation, ReservationConfirmation } from '../types';
import { BAKERY_INFO } from '../data/bakeryData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: ThemeMode;
}

const TIME_SLOTS = [
  '08:00 AM',
  '09:00 AM',
  '10:00 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '03:30 PM',
];

const SEATING_OPTIONS = [
  { id: 'salon', label: 'Bakery Salon', desc: 'Warm bakery aroma & cozy seating' },
  { id: 'window', label: 'Window View', desc: 'Natural sunlight & street view' },
  { id: 'terrace', label: 'Covered Terrace', desc: 'Fresh air & tranquil atmosphere' },
];

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  theme,
}) => {
  const isDark = theme === 'dark';

  // Today's date string for input min attribute
  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<TableReservation>({
    fullName: '',
    email: '',
    phone: '',
    date: todayStr,
    time: '10:00 AM',
    guests: 2,
    seatingPreference: 'Bakery Salon',
    specialNotes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState<ReservationConfirmation | null>(null);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value, 10) || 1 : value,
    }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) {
      errors.fullName = 'Please enter your name';
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.email = 'Please provide a valid email';
    }
    if (!formData.phone.trim() || formData.phone.length < 7) {
      errors.phone = 'Please provide a contact phone number';
    }
    if (!formData.date) {
      errors.date = 'Please select a date';
    }
    if (!formData.time) {
      errors.time = 'Please select a time';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate instant reservation processing
    setTimeout(() => {
      const refCode = `BPA-${Math.floor(1000 + Math.random() * 9000)}`;
      const confirmation: ReservationConfirmation = {
        ...formData,
        referenceCode: refCode,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setConfirmedReservation(confirmation);
      setIsSubmitting(false);
    }, 600);
  };

  const handleResetAndClose = () => {
    setConfirmedReservation(null);
    setFormErrors({});
    onClose();
  };

  const generateGoogleCalendarUrl = (res: ReservationConfirmation) => {
    const title = encodeURIComponent(`Table at Boulangerie Pierre Alix (${res.guests} Guests)`);
    const details = encodeURIComponent(
      `Table Reservation Ref: #${res.referenceCode}\nName: ${res.fullName}\nSeating: ${res.seatingPreference}\nAddress: 222 Muswell Hill Broadway, London N10 3SH\nPhone: +44 20 8374 3795`
    );
    const location = encodeURIComponent('222 Muswell Hill Broadway, London N10 3SH, UK');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="reservation-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleResetAndClose();
            }
          }}
          aria-modal="true"
          role="dialog"
        >
          {/* Modal Dialog Container - Compact Card that does NOT cover full screen */}
          <motion.div
            id="reservation-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`relative w-full max-w-lg max-h-[88vh] flex flex-col rounded-2xl sm:rounded-3xl shadow-2xl border transition-colors overflow-hidden ${
              isDark
                ? 'bg-[#0E1B2F] border-[#D97736]/30 text-[#FAF7F2]'
                : 'bg-[#FAF7F2] border-[#D97736]/25 text-[#0E1B2F]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className={`relative px-6 py-5 sm:px-7 sm:py-6 border-b flex items-start justify-between ${
                isDark
                  ? 'border-white/10 bg-[#152642]/60'
                  : 'border-[#D97736]/15 bg-white/70'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-[#D97736]/15 border border-[#D97736]/30 flex items-center justify-center text-[#D97736]">
                  <UtensilsCrossed className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h2
                      id="modal-title"
                      className="text-xl sm:text-2xl font-bold font-serif tracking-tight"
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                    >
                      {confirmedReservation ? 'Reservation Confirmed' : 'Reserve a Table'}
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-[#D97736]/15 text-[#D97736]">
                      <Sparkles className="w-2.5 h-2.5" />
                      Salon
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">
                    {confirmedReservation
                      ? 'We look forward to welcoming you in Muswell Hill'
                      : 'French artisan breakfast, brunch & pastry tasting'}
                  </p>
                </div>
              </div>

              {/* Close Button */}
              <button
                id="close-reservation-modal-btn"
                type="button"
                onClick={handleResetAndClose}
                className={`p-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#D97736] ${
                  isDark
                    ? 'text-neutral-400 hover:text-white hover:bg-white/10'
                    : 'text-neutral-500 hover:text-[#0E1B2F] hover:bg-black/5'
                }`}
                aria-label="Close reservation dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
              {confirmedReservation ? (
                /* Success Confirmation State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-2"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#C4E8D1]/20 border border-[#C4E8D1] flex items-center justify-center text-[#2D6A4F] dark:text-[#C4E8D1]">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>

                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D97736]">
                      Booking Reference
                    </span>
                    <div className="text-3xl font-mono font-bold tracking-wider mt-1 text-[#D97736]">
                      #{confirmedReservation.referenceCode}
                    </div>
                  </div>

                  {/* Summary Card */}
                  <div
                    className={`text-left p-4 sm:p-5 rounded-2xl border space-y-3 text-xs sm:text-sm ${
                      isDark
                        ? 'bg-[#152642]/80 border-white/10 text-neutral-200'
                        : 'bg-white border-[#D97736]/15 text-[#203147]'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b pb-2 border-neutral-500/20">
                      <span className="text-neutral-400">Guest Name</span>
                      <span className="font-semibold text-right">{confirmedReservation.fullName}</span>
                    </div>
                    <div className="flex items-center justify-between border-b pb-2 border-neutral-500/20">
                      <span className="text-neutral-400">Date & Time</span>
                      <span className="font-semibold text-right">
                        {confirmedReservation.date} • {confirmedReservation.time}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-b pb-2 border-neutral-500/20">
                      <span className="text-neutral-400">Party Size</span>
                      <span className="font-semibold text-right">{confirmedReservation.guests} {confirmedReservation.guests === 1 ? 'Guest' : 'Guests'}</span>
                    </div>
                    <div className="flex items-center justify-between border-b pb-2 border-neutral-500/20">
                      <span className="text-neutral-400">Seating Area</span>
                      <span className="font-semibold text-right">{confirmedReservation.seatingPreference}</span>
                    </div>
                    <div className="flex items-start justify-between pt-1">
                      <span className="text-neutral-400">Location</span>
                      <span className="font-medium text-right text-xs">
                        222 Muswell Hill Broadway, London N10 3SH
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-400 italic">
                    A confirmation notice has been sent to <strong>{confirmedReservation.email}</strong>. 
                    We hold tables for 15 minutes.
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={generateGoogleCalendarUrl(confirmedReservation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-semibold border transition-colors ${
                        isDark
                          ? 'border-white/20 hover:bg-white/10 text-white'
                          : 'border-[#0E1B2F]/20 hover:bg-black/5 text-[#0E1B2F]'
                      }`}
                    >
                      <CalendarPlus className="w-4 h-4 text-[#D97736]" />
                      <span>Add to Google Calendar</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="flex-1 py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-semibold bg-[#D97736] text-white hover:bg-[#B85D22] shadow-md transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* Reservation Form */
                <form id="table-reservation-form" onSubmit={handleSubmit} className="space-y-4">
                  {/* Date & Time Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Date Input */}
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1 text-neutral-400"
                      >
                        Date *
                      </label>
                      <div className="relative">
                        <input
                          id="res-date"
                          name="date"
                          type="date"
                          min={todayStr}
                          value={formData.date}
                          onChange={handleInputChange}
                          className={`w-full px-3.5 py-2.5 pl-10 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#D97736] transition-colors ${
                            isDark
                              ? 'bg-[#152642]/80 border-white/10 text-white'
                              : 'bg-white border-[#D97736]/20 text-[#0E1B2F]'
                          } ${formErrors.date ? 'border-red-500' : ''}`}
                          required
                        />
                        <Calendar className="w-4 h-4 text-[#D97736] absolute left-3.5 top-3 pointer-events-none" />
                      </div>
                      {formErrors.date && (
                        <p className="text-[11px] text-red-500 mt-1">{formErrors.date}</p>
                      )}
                    </div>

                    {/* Time Slot Select */}
                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1 text-neutral-400"
                      >
                        Time Slot *
                      </label>
                      <div className="relative">
                        <select
                          id="res-time"
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className={`w-full px-3.5 py-2.5 pl-10 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#D97736] transition-colors appearance-none ${
                            isDark
                              ? 'bg-[#152642] border-white/10 text-white'
                              : 'bg-white border-[#D97736]/20 text-[#0E1B2F]'
                          }`}
                        >
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        <Clock className="w-4 h-4 text-[#D97736] absolute left-3.5 top-3 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Number of Guests & Seating Preference Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* Guests Count */}
                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1 text-neutral-400"
                      >
                        Guests *
                      </label>
                      <div className="relative">
                        <select
                          id="res-guests"
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          className={`w-full px-3.5 py-2.5 pl-10 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#D97736] transition-colors appearance-none ${
                            isDark
                              ? 'bg-[#152642] border-white/10 text-white'
                              : 'bg-white border-[#D97736]/20 text-[#0E1B2F]'
                          }`}
                        >
                          <option value="1">1 Person (Solo Table)</option>
                          <option value="2">2 People</option>
                          <option value="3">3 People</option>
                          <option value="4">4 People</option>
                          <option value="5">5 People</option>
                          <option value="6">6 People</option>
                          <option value="8">7+ (Large Party)</option>
                        </select>
                        <Users className="w-4 h-4 text-[#D97736] absolute left-3.5 top-3 pointer-events-none" />
                      </div>
                    </div>

                    {/* Seating Preference */}
                    <div>
                      <label
                        htmlFor="res-seating"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1 text-neutral-400"
                      >
                        Seating Preference
                      </label>
                      <div className="relative">
                        <select
                          id="res-seating"
                          name="seatingPreference"
                          value={formData.seatingPreference}
                          onChange={handleInputChange}
                          className={`w-full px-3.5 py-2.5 pl-10 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#D97736] transition-colors appearance-none ${
                            isDark
                              ? 'bg-[#152642] border-white/10 text-white'
                              : 'bg-white border-[#D97736]/20 text-[#0E1B2F]'
                          }`}
                        >
                          {SEATING_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.label}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <MapPin className="w-4 h-4 text-[#D97736] absolute left-3.5 top-3 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Personal Contact Details */}
                  <div className="space-y-3.5 pt-1">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1 text-neutral-400"
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <input
                          id="res-name"
                          name="fullName"
                          type="text"
                          placeholder="e.g. Charlotte Dubois"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className={`w-full px-3.5 py-2.5 pl-10 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#D97736] transition-colors ${
                            isDark
                              ? 'bg-[#152642]/80 border-white/10 text-white placeholder-neutral-500'
                              : 'bg-white border-[#D97736]/20 text-[#0E1B2F] placeholder-neutral-400'
                          } ${formErrors.fullName ? 'border-red-500' : ''}`}
                          required
                        />
                        <User className="w-4 h-4 text-[#D97736] absolute left-3.5 top-3 pointer-events-none" />
                      </div>
                      {formErrors.fullName && (
                        <p className="text-[11px] text-red-500 mt-1">{formErrors.fullName}</p>
                      )}
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {/* Email */}
                      <div>
                        <label
                          htmlFor="res-email"
                          className="block text-xs font-semibold uppercase tracking-wider mb-1 text-neutral-400"
                        >
                          Email Address *
                        </label>
                        <div className="relative">
                          <input
                            id="res-email"
                            name="email"
                            type="email"
                            placeholder="charlotte@example.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`w-full px-3.5 py-2.5 pl-10 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#D97736] transition-colors ${
                              isDark
                                ? 'bg-[#152642]/80 border-white/10 text-white placeholder-neutral-500'
                                : 'bg-white border-[#D97736]/20 text-[#0E1B2F] placeholder-neutral-400'
                            } ${formErrors.email ? 'border-red-500' : ''}`}
                            required
                          />
                          <Mail className="w-4 h-4 text-[#D97736] absolute left-3.5 top-3 pointer-events-none" />
                        </div>
                        {formErrors.email && (
                          <p className="text-[11px] text-red-500 mt-1">{formErrors.email}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="res-phone"
                          className="block text-xs font-semibold uppercase tracking-wider mb-1 text-neutral-400"
                        >
                          Phone Number *
                        </label>
                        <div className="relative">
                          <input
                            id="res-phone"
                            name="phone"
                            type="tel"
                            placeholder="+44 7700 900077"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`w-full px-3.5 py-2.5 pl-10 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-[#D97736] transition-colors ${
                              isDark
                                ? 'bg-[#152642]/80 border-white/10 text-white placeholder-neutral-500'
                                : 'bg-white border-[#D97736]/20 text-[#0E1B2F] placeholder-neutral-400'
                            } ${formErrors.phone ? 'border-red-500' : ''}`}
                            required
                          />
                          <Phone className="w-4 h-4 text-[#D97736] absolute left-3.5 top-3 pointer-events-none" />
                        </div>
                        {formErrors.phone && (
                          <p className="text-[11px] text-red-500 mt-1">{formErrors.phone}</p>
                        )}
                      </div>
                    </div>

                    {/* Special Requests (Optional) */}
                    <div>
                      <label
                        htmlFor="res-notes"
                        className="block text-xs font-semibold uppercase tracking-wider mb-1 text-neutral-400"
                      >
                        Dietary Notes or Occasion (Optional)
                      </label>
                      <textarea
                        id="res-notes"
                        name="specialNotes"
                        rows={2}
                        placeholder="e.g., Birthday breakfast, high chair required, nut allergy..."
                        value={formData.specialNotes}
                        onChange={handleInputChange}
                        className={`w-full px-3.5 py-2 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-[#D97736] transition-colors resize-none ${
                          isDark
                            ? 'bg-[#152642]/80 border-white/10 text-white placeholder-neutral-500'
                            : 'bg-white border-[#D97736]/20 text-[#0E1B2F] placeholder-neutral-400'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Submission Button */}
                  <div className="pt-2">
                    <button
                      id="submit-reservation-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-white bg-[#D97736] hover:bg-[#B85D22] shadow-[0_4px_16px_rgba(217,119,54,0.3)] transition-all duration-200 transform active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Securing Your Table...</span>
                        </>
                      ) : (
                        <>
                          <UtensilsCrossed className="w-4 h-4" />
                          <span>Confirm Table Reservation</span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-neutral-400 mt-2">
                      Instant reservation • No booking fee • Free cancellation
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
