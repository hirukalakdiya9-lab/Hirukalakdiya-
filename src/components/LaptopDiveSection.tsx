import { useState, useCallback } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ASSETS, LAPTOP_CASES, PROFILE } from '../data/portfolioData';
import { buildWhatsAppUrl, cycleIndex, formatCaseCounter } from '../utils/whatsapp';
import { DesignerBadge } from './DesignerBadge';

interface LaptopDiveSectionProps {
  onContactClick: () => void;
}

export function LaptopDiveSection({ onContactClick }: LaptopDiveSectionProps) {
  const prefersReduced = useReducedMotion();
  const [stageMode, setStageMode] = useState<'studio' | 'case'>('case');
  const [activeIndex, setActiveIndex] = useState(0);
  const [flashKey, setFlashKey] = useState(0);

  const currentCase = LAPTOP_CASES[activeIndex];
  const totalCases = LAPTOP_CASES.length;

  const goToCase = useCallback(
    (delta: number) => {
      setStageMode('case');
      setActiveIndex((prev) => cycleIndex(prev, totalCases, delta));
      setFlashKey((k) => k + 1);
    },
    [totalCases]
  );

  const orderThisStyleUrl = buildWhatsAppUrl([
    'Hi Hiruka Lakdiya,',
    `I saw the laptop showcase: ${currentCase.ticketTitle}`,
    `Service: ${currentCase.serviceLabel}`,
  ]);

  return (
    <section
      id="studio"
      tabIndex={0}
      onKeyDown={(e) => {
        if (stageMode !== 'case') return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToCase(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToCase(-1);
        }
      }}
      aria-label="Hiruka Lakdiya Interactive Laptop Showcase"
      className="haldoren-stage relative w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-8 sm:pt-10 pb-20 sm:pb-24 md:pb-28 overflow-hidden focus-visible:outline-2 focus-visible:outline-white"
    >
      {/* Haldoren viewport-style white tag nav bar */}
      <div className="relative z-30 max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setStageMode('studio')}
            aria-pressed={stageMode === 'studio'}
            className={`haldoren-tag min-h-[44px] px-4 sm:px-5 text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap cursor-pointer ${
              stageMode === 'studio' ? 'ring-2 ring-[#facc15]' : 'opacity-90'
            }`}
          >
            my studio
          </button>
          <button
            type="button"
            onClick={() => setStageMode('case')}
            aria-pressed={stageMode === 'case'}
            className={`haldoren-tag min-h-[44px] px-4 sm:px-5 text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap cursor-pointer ${
              stageMode === 'case' ? 'ring-2 ring-[#facc15]' : 'opacity-90'
            }`}
          >
            laptop showcase
          </button>
        </div>

        <span className="hidden lg:inline-block text-white/95 font-semibold tracking-[0.16em] text-sm uppercase">
          HIRUKA LAKDIYA
        </span>

        <button
          type="button"
          onClick={onContactClick}
          className="haldoren-tag min-h-[44px] px-4 sm:px-5 text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap cursor-pointer"
        >
          discuss a project
        </button>
      </div>

      {/* Main Interactive Stage */}
      <div className="relative z-20 max-w-[1360px] mx-auto mt-8 sm:mt-10 min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {stageMode === 'studio' ? (
            <motion.div
              key="studio-view"
              initial={prefersReduced ? false : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative w-full min-h-[520px] sm:min-h-[580px] flex flex-col items-center justify-end pt-10"
            >
              {/* Giant Haldoren Wordmark behind Hiruka */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 sm:top-6 inset-x-0 flex justify-center overflow-hidden"
              >
                <span
                  className="font-black uppercase leading-[0.86] tracking-[-0.04em] select-none"
                  style={{
                    fontSize: 'clamp(4.4rem, 19vw, 15.5rem)',
                    background:
                      'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(241,245,243,0.9) 52%, rgba(215,230,222,0.22) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  HIRUKA
                </span>
              </div>

              {/* Handwritten Caveat Brush script */}
              <div
                className="pointer-events-none absolute left-2 sm:left-[10%] top-[24%] sm:top-[28%] -rotate-8 font-script text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.3)] z-20"
                style={{ fontSize: 'clamp(2.1rem, 5vw, 4.4rem)' }}
              >
                {PROFILE.scriptTag}
              </div>

              {/* Hanging lanyard card */}
              <div className="hidden md:block absolute right-4 lg:right-10 -top-10 z-25">
                <DesignerBadge variant="stage" onClick={onContactClick} />
              </div>

              {/* Cutout portrait of Hiruka standing in front of wordmark */}
              <div className="relative z-10 w-[270px] sm:w-[340px] md:w-[380px] flex justify-center">
                <img
                  src={ASSETS.cutout}
                  alt="Hiruka Lakdiya in the green studio showcase"
                  className="w-full h-auto max-h-[480px] sm:max-h-[540px] object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = ASSETS.cutoutPng;
                  }}
                />
              </div>

              {/* Dive into Laptop CTA */}
              <button
                type="button"
                onClick={() => setStageMode('case')}
                className="relative z-30 -mt-6 mb-2 min-h-[48px] px-7 py-3 rounded-full bg-[#0d0f0e] text-white font-semibold uppercase tracking-widest text-xs sm:text-sm hover:bg-[#19201c] transition-colors cursor-pointer shadow-xl"
              >
                Open Laptop Showcase
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="case-view"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center"
            >
              {/* Left Column: Description & counter */}
              <div className="lg:col-span-3 order-2 lg:order-1 text-white flex flex-col items-center lg:items-start text-center lg:text-left">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCase.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="max-w-[260px]"
                  >
                    <p className="text-[17px] font-bold tracking-tight text-[#cfeee0]">
                      {currentCase.keyLabel}
                    </p>
                    <p className="mt-3 text-[15px] leading-snug font-medium text-white/95">
                      {currentCase.description}
                    </p>
                    <p className="mt-5 text-xs font-bold tracking-[0.18em] text-white/80 tabular-nums">
                      {formatCaseCounter(activeIndex, totalCases)}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <a
                  href={orderThisStyleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-white text-[#0d0f0e] text-xs font-bold uppercase tracking-wider hover:bg-[#cfeee0] transition-colors whitespace-nowrap"
                >
                  Order This Style
                </a>
              </div>

              {/* Center Column: Silver Minimalist Laptop framing Hiruka's actual work */}
              <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => goToCase(1)}
                  aria-label={`Next showcase case (currently ${currentCase.ticketTitle})`}
                  className="group w-full max-w-[660px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {/* Laptop Lid */}
                  <div className="relative rounded-t-[20px] sm:rounded-t-[24px] bg-gradient-to-b from-[#d8e0dd] via-[#b8c2be] to-[#9aa5a0] p-[8px] sm:p-[11px] shadow-[0_32px_70px_rgba(0,0,0,0.48)]">
                    {/* Tiny camera dot */}
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1a221f]/65 mx-auto mb-[5px]" />

                    {/* Screen Bezel */}
                    <div className="relative w-full aspect-[16/10] rounded-[6px] bg-[#060606] overflow-hidden border border-black/80">
                      <AnimatePresence mode="wait">
                        {currentCase.video ? (
                          <motion.div
                            key={currentCase.id}
                            initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReduced ? undefined : { opacity: 0 }}
                            transition={{ duration: 0.42, ease: [0.25, 0.1, 0.25, 1] }}
                            style={{ backgroundColor: currentCase.accentBg }}
                            className="w-full h-full flex items-center justify-center"
                          >
                            <video
                              src={currentCase.video}
                              poster={currentCase.poster}
                              aria-label={currentCase.imageAlt}
                              autoPlay={!prefersReduced}
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              className="w-full h-full object-contain"
                            />
                          </motion.div>
                        ) : (
                          <motion.img
                            key={currentCase.id}
                            src={currentCase.image}
                            alt={currentCase.imageAlt}
                            initial={prefersReduced ? false : { opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReduced ? undefined : { opacity: 0 }}
                            transition={{ duration: 0.42, ease: [0.25, 0.1, 0.25, 1] }}
                            style={{ backgroundColor: currentCase.accentBg }}
                            className="w-full h-full object-contain"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </AnimatePresence>

                      {/* Brief white flash on case change */}
                      {flashKey > 0 && !prefersReduced && (
                        <motion.div
                          key={flashKey}
                          aria-hidden="true"
                          initial={{ opacity: 0.45 }}
                          animate={{ opacity: 0 }}
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                          className="pointer-events-none absolute inset-0 bg-white z-10"
                        />
                      )}

                      {/* Glass sheen overlay */}
                      <div aria-hidden="true" className="laptop-sheen pointer-events-none absolute inset-0 z-10" />
                    </div>
                  </div>

                  {/* Laptop Base Hinge & Deck */}
                  <div className="relative mx-auto w-[108%] -ml-[4%] h-[14px] sm:h-[18px] rounded-b-[14px] bg-gradient-to-b from-[#e6ecea] via-[#bcc6c2] to-[#7c8782] shadow-[0_14px_30px_rgba(0,0,0,0.4)]">
                    <div className="w-[18%] h-[4px] mx-auto rounded-b-full bg-[#6d7873]/70" />
                  </div>
                </button>
              </div>

              {/* Right Column: Punched Paper Ticket Card + Round Prev/Next Buttons */}
              <div className="lg:col-span-3 order-3 flex flex-col items-center lg:items-end gap-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCase.id}
                    initial={prefersReduced ? false : { opacity: 0, y: -32, rotate: -4 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -20, rotate: 3 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                    className="relative w-full max-w-[300px] bg-white text-[#0d0f0e] rounded-[4px] px-8 pt-6 pb-5 shadow-[0_20px_42px_rgba(0,0,0,0.28)]"
                  >
                    {/* 4 Corner Punch Holes */}
                    <span aria-hidden="true" className="ticket-hole absolute top-2.5 left-2.5 w-4 h-4 rounded-full" />
                    <span aria-hidden="true" className="ticket-hole absolute top-2.5 right-2.5 w-4 h-4 rounded-full" />
                    <span aria-hidden="true" className="ticket-hole absolute bottom-2.5 left-2.5 w-4 h-4 rounded-full" />
                    <span aria-hidden="true" className="ticket-hole absolute bottom-2.5 right-2.5 w-4 h-4 rounded-full" />

                    <h3 className="font-anton text-[2.4rem] sm:text-[2.7rem] leading-none tracking-tight uppercase whitespace-nowrap">
                      {currentCase.ticketTitle}
                    </h3>

                    <div className="mt-3 space-y-1">
                      {currentCase.ticketRows.map((row) => (
                        <div
                          key={row}
                          className="text-right text-[11px] font-bold tracking-[0.04em] uppercase border-b border-dotted border-[#2a2a2a] pb-0.5"
                        >
                          {row}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Round Buttons (Haldoren exact styling) */}
                <div className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => goToCase(-1)}
                    className="group flex flex-col items-center gap-2 text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    aria-label="Previous showcase case"
                  >
                    <span className="w-12 h-12 rounded-full border-2 border-white/90 flex items-center justify-center group-hover:scale-105 group-hover:bg-white/10 transition-all">
                      <ArrowLeft className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-semibold leading-tight text-center">
                      previous{' '}
                      <br />
                      case
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => goToCase(1)}
                    className="group flex flex-col items-center gap-2 text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    aria-label="Next showcase case"
                  >
                    <span className="w-12 h-12 rounded-full bg-white text-[#11402c] flex items-center justify-center group-hover:scale-105 group-hover:bg-[#cfeee0] transition-all shadow-md">
                      <ArrowRight className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-semibold leading-tight text-center">
                      next{' '}
                      <br />
                      case
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
