import { motion, useReducedMotion } from 'framer-motion';
import { ASSETS, PROFILE } from '../data/portfolioData';
import { ContactButton, Magnet } from './MotionPrimitives';
import { DesignerBadge } from './DesignerBadge';

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { label: 'About', target: 'about' },
  { label: 'Services', target: 'services' },
  { label: 'Projects', target: 'projects' },
  { label: 'Contact', target: 'contact' },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[640px] max-h-[1080px] flex flex-col justify-between bg-[#0C0C0C] overflow-hidden"
    >
      {/* Subtle emerald studio radial depth behind the portrait to harmonize Jack + Haldoren */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 46% at 50% 62%, rgba(20, 80, 58, 0.32) 0%, rgba(12, 12, 12, 0) 72%)',
        }}
      />

      {/* Top Navigation — Jack exact layout: evenly spaced uppercase Kanit links */}
      <motion.header
        initial={prefersReduced ? false : { opacity: 0, y: -20 }}
        animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-30 w-full px-6 md:px-10 pt-6 md:pt-8"
      >
        <nav aria-label="Primary" className="w-full flex items-center justify-between gap-4">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => onNavigate(item.target)}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.35rem] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center hover:opacity-70 transition-opacity duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </motion.header>

      {/* Massive Hero Heading — Jack exact .hero-heading gradient */}
      <div className="relative z-10 w-full overflow-hidden px-4 sm:px-6 md:px-8 mt-2 sm:mt-2 md:mt-0 pointer-events-none">
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 40 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          className="hero-heading font-black uppercase tracking-tight leading-[0.9] text-center whitespace-nowrap w-full select-none"
          style={{ fontSize: 'clamp(2.9rem, 13.8vw, 15.2rem)' }}
        >
          Hi, i&rsquo;m hiruka
        </motion.h1>

        {/* Haldoren handwritten accent script tucked cleanly beneath the left end */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
          animate={prefersReduced ? undefined : { opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.5, 0, 0.3, 1] }}
          className="hidden md:block absolute left-[5.5%] bottom-[6%] -rotate-6 font-script text-[#facc15] drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
          style={{ fontSize: 'clamp(1.7rem, 3.1vw, 2.9rem)' }}
        >
          {PROFILE.scriptTag}
        </motion.div>

        <p className="md:hidden text-center font-script text-[#facc15] text-[2rem] leading-none -mt-1 -rotate-3 drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]">
          {PROFILE.scriptTag}
        </p>
      </div>

      {/* Hanging Haldoren Lanyard Designer Card tucked cleanly in the right studio void below the headline */}
      <div className="hidden lg:block absolute top-[265px] xl:top-[285px] right-8 xl:right-14 z-25">
        <DesignerBadge variant="hero" onClick={() => onNavigate('contact')} />
      </div>

      {/* Centered Magnetic Portrait — Hiruka Lakdiya clean transparent cutout */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 30 }}
        animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-10 sm:bottom-0 z-20 flex items-end justify-center w-[335px] sm:w-[345px] md:w-[385px] lg:w-[410px] xl:w-[435px]"
      >
        <Magnet padding={150} strength={4} className="w-full flex items-end justify-center">
          <img
            src={ASSETS.cutout}
            alt="Hiruka Lakdiya wearing a white blazer and black shirt"
            className="w-full h-auto max-h-[68vh] sm:max-h-[72vh] object-contain object-bottom drop-shadow-[0_18px_42px_rgba(0,0,0,0.72)] select-none"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = ASSETS.cutoutPng;
            }}
          />
        </Magnet>
      </motion.div>

      {/* Bottom fade vignette so tagline & button remain high-contrast over the blazer & trousers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-36 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/85 to-transparent z-20"
      />

      {/* Bottom Bar — Jack exact left tagline + right glowing Contact Me CTA */}
      <div className="relative z-30 w-full flex items-end justify-between gap-4 px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-[175px] sm:max-w-[260px] md:max-w-[300px]"
        >
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
            style={{ fontSize: 'clamp(0.74rem, 1.35vw, 1.25rem)' }}
          >
            {PROFILE.tagline}
          </p>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.48, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <ContactButton label="Contact Me" onClick={() => onNavigate('contact')} />
        </motion.div>
      </div>

      {/* Subtle scroll-drip cue from Haldoren */}
      <button
        type="button"
        onClick={() => onNavigate('showcase-strip')}
        className="hidden md:flex flex-col items-center gap-2 absolute left-1/2 -translate-x-1/2 bottom-6 z-30 text-[#D7E2EA]/80 hover:text-white transition-colors cursor-pointer"
        aria-label="Scroll into the work"
      >
        <div className="relative w-[1.5px] h-[22px] bg-white/30 overflow-hidden rounded-full">
          <span className="scroll-drip-bead absolute left-0 w-full h-[40%] bg-white rounded-full" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] whitespace-nowrap">
          scroll into the work
        </span>
      </button>
    </section>
  );
}
