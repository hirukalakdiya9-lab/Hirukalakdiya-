import React, { useState } from 'react';
import { MessageCircle, Phone, Send } from 'lucide-react';
import { ASSETS, PROFILE, SERVICES } from '../data/portfolioData';
import {
  buildInquiryWhatsAppUrl,
  validateInquiryForm,
  InquiryFormInput,
} from '../utils/whatsapp';
import { FadeIn } from './MotionPrimitives';

const INITIAL_FORM: InquiryFormInput = {
  name: '',
  service: SERVICES[0].name,
  phone: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<InquiryFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setReadyUrl(null);
      return;
    }

    setErrors({});
    const url = buildInquiryWhatsAppUrl(form);
    setReadyUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative z-30 w-full bg-[#0C0C0C] border-t border-white/10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 pb-12"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Brand CTA + Direct WhatsApp/Call */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <FadeIn delay={0} y={24}>
            <h2
              className="hero-heading font-black uppercase leading-[0.92] tracking-tight"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 5.2rem)' }}
            >
              Let&rsquo;s build together
            </h2>
          </FadeIn>

          <p className="text-[#D7E2EA]/85 text-base sm:text-lg leading-relaxed max-w-md">
            Send your project idea directly to {PROFILE.fullName} on WhatsApp. Fast, friendly reply
            for websites, banners, and creative visuals.
          </p>

          <p className="text-sm text-[#9fd8bf] leading-relaxed max-w-md">
            ඔබට අවශ්‍ය website එක හෝ design එක ගැන මෙතනින් WhatsApp message එකක් සාදා Send කරන්න.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <img
              src={ASSETS.headshot}
              alt="Hiruka Lakdiya"
              className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#facc15]"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-lg font-bold text-white leading-tight">{PROFILE.fullName}</p>
              <p className="text-sm text-[#D7E2EA]/75">{PROFILE.displayRole}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={PROFILE.quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#22c55e] text-[#052e16] font-bold text-sm uppercase tracking-wider hover:bg-[#4ade80] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {PROFILE.whatsappLocal}
            </a>

            <a
              href={`tel:${PROFILE.whatsappLocal.replace(/\s+/g, '')}`}
              className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#D7E2EA]/40 text-white font-semibold text-sm uppercase tracking-wider hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>

        {/* Right: Validated WhatsApp Message Builder */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full rounded-[28px] bg-[#141615] border border-white/15 p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Kasun Perera"
                  className="min-h-[46px] rounded-xl bg-[#0C0C0C] border border-white/20 px-4 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#facc15]"
                />
                {errors.name && (
                  <p role="alert" className="text-xs text-[#fca5a5]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-phone" className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]">
                  Your Phone (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="077 123 4567"
                  className="min-h-[46px] rounded-xl bg-[#0C0C0C] border border-white/20 px-4 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#facc15]"
                />
                {errors.phone && (
                  <p role="alert" className="text-xs text-[#fca5a5]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-service" className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]">
                Service Needed
              </label>
              <select
                id="contact-service"
                value={form.service}
                onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                className="min-h-[46px] rounded-xl bg-[#0C0C0C] border border-white/20 px-4 text-sm text-white focus:outline-none focus:border-[#facc15]"
              >
                {SERVICES.map((s) => (
                  <option key={s.number} value={s.name}>
                    {s.number} — {s.name}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p role="alert" className="text-xs text-[#fca5a5]">
                  {errors.service}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]">
                Project Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me what kind of website, banner, or design you need..."
                className="rounded-xl bg-[#0C0C0C] border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#facc15] resize-none"
              />
              {errors.message && (
                <p role="alert" className="text-xs text-[#fca5a5]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="contact-btn min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-white cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Open in WhatsApp
              </button>

              <p className="text-xs text-[#D7E2EA]/65 max-w-xs">
                WhatsApp opens with your message ready. Press Send in WhatsApp and {PROFILE.firstName} will reply to confirm.
              </p>
            </div>

            {readyUrl && (
              <div
                role="status"
                className="rounded-xl bg-[#0b2f20] border border-[#9fd8bf]/35 px-4 py-3 text-xs sm:text-sm text-[#cfeee0] flex flex-wrap items-center justify-between gap-2"
              >
                <span>Message prepared — press Send inside WhatsApp to finish.</span>
                <a
                  href={readyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-white whitespace-nowrap"
                >
                  Open WhatsApp link
                </a>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#D7E2EA]/65">
        <p>© {PROFILE.year} {PROFILE.fullName}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#hero" className="hover:text-white transition-colors">
            Top
          </a>
          <a href="#studio" className="hover:text-white transition-colors">
            Laptop Showcase
          </a>
          <a href="#services" className="hover:text-white transition-colors">
            Services
          </a>
          <a
            href={PROFILE.quickWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors tabular-nums"
          >
            {PROFILE.whatsappLocal}
          </a>
        </div>
      </footer>
    </section>
  );
}
