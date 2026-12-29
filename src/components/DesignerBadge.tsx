import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ASSETS, PROFILE } from '../data/portfolioData';

interface DesignerBadgeProps {
  variant?: 'hero' | 'stage';
  className?: string;
  onClick?: () => void;
}

/**
 * Haldoren-inspired hanging lanyard ID badge featuring Hiruka Lakdiya's portrait and details.
 */
export function DesignerBadge({ variant = 'stage', className = '', onClick }: DesignerBadgeProps) {
  const prefersReduced = useReducedMotion();
  const [swingKey, setSwingKey] = useState(0);
  const isHero = variant === 'hero';

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: -90, rotate: 6 }}
      animate={prefersReduced ? undefined : { opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1.0, delay: isHero ? 0.65 : 0.2, ease: [0.2, 0.8, 0.2, 1] }}
      className={`select-none ${className}`}
    >
      <div
        className={`lanyard-sway flex flex-col items-center cursor-grab active:cursor-grabbing ${
          isHero ? 'w-[172px] lg:w-[196px]' : 'w-[196px] sm:w-[218px]'
        }`}
        onPointerEnter={() => {
          if (!prefersReduced) setSwingKey((k) => k + 1);
        }}
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        aria-label={onClick ? 'View Hiruka Lakdiya contact details' : undefined}
      >
        <motion.div
          key={swingKey}
          initial={swingKey > 0 && !prefersReduced ? { rotate: 0 } : false}
          animate={
            swingKey > 0 && !prefersReduced
              ? { rotate: [0, -6, 4.5, -2.5, 0] }
              : undefined
          }
          transition={{ duration: 1.25, ease: 'easeOut' }}
          style={{ transformOrigin: '50% 0%' }}
          className="flex flex-col items-center w-full"
        >
          {/* Woven white lanyard strap */}
          <div className="relative flex flex-col items-center">
            {isHero && (
              <div className="w-2.5 h-2.5 rounded-full bg-[#e6ece9] border border-black/30 shadow mb-[-2px] z-10" />
            )}
            <div
              className={`w-[12px] bg-gradient-to-b from-[#cfd7d3] via-[#f4f7f5] to-[#dfe5e2] shadow-md rounded-b-[2px] border-x border-black/10 ${
                isHero ? 'h-[34px]' : 'h-[56px] sm:h-[78px]'
              }`}
            />
            {/* Silver swivel clip */}
            <div className="w-[24px] h-[16px] -mt-[3px] rounded-[4px] bg-gradient-to-b from-[#eef2f0] via-[#b8c1bd] to-[#7d8883] border border-black/25 shadow-sm flex items-center justify-center">
              <div className="w-[10px] h-[4px] rounded-full bg-black/25" />
            </div>
            <div className="w-[10px] h-[10px] -mt-[2px] rounded-full border-2 border-[#c7d0cc] bg-transparent shadow-sm" />
          </div>

          {/* Clear plastic sleeve + white designer card */}
          <div className="relative w-full -mt-[2px] rounded-[12px] p-[6px] bg-white/18 backdrop-blur-sm border border-white/45 shadow-[0_18px_38px_rgba(0,0,0,0.45)]">
            <div className="w-[34px] h-[6px] rounded-full bg-black/30 mx-auto mb-[5px] border border-white/30" />
            <div className="relative rounded-[7px] bg-[#f8faf9] text-[#141615] px-3 pt-3 pb-3.5 overflow-hidden">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="text-[20px] leading-[0.9] font-black tracking-tight uppercase">
                  Designer
                  <br />
                  Card
                </div>
                <span className="text-[10px] font-bold tracking-wider pt-0.5 tabular-nums">
                  {PROFILE.year}
                </span>
              </div>

              <div className="mt-2 pt-1 border-t border-[#1e2421] text-[8.5px] font-bold tracking-[0.06em] uppercase text-[#1f2622]">
                Web Designer // Studio
              </div>

              {/* Portrait inside badge */}
              <div className="mt-2.5 mx-auto w-[78px] h-[94px] rounded-[6px] overflow-hidden bg-[#0c0c0c] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]">
                <img
                  src={ASSETS.headshot}
                  alt="Hiruka Lakdiya designer ID portrait"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Key-value lines */}
              <div className="mt-2.5 space-y-[4px] text-[8px] font-bold uppercase tracking-[0.02em]">
                <div className="flex items-end justify-between border-b border-dotted border-[#2d3330] pb-[2px] gap-1">
                  <span className="text-[#4a524d]">Name</span>
                  <span className="font-semibold text-[#111513] whitespace-nowrap">H. Lakdiya</span>
                </div>
                <div className="flex items-end justify-between border-b border-dotted border-[#2d3330] pb-[2px] gap-1">
                  <span className="text-[#4a524d]">Focus</span>
                  <span className="font-semibold text-[#111513] whitespace-nowrap">Web &amp; Motion</span>
                </div>
                <div className="flex items-end justify-between border-b border-dotted border-[#2d3330] pb-[2px] gap-1">
                  <span className="text-[#4a524d]">WA</span>
                  <span className="font-semibold text-[#111513] tabular-nums whitespace-nowrap">
                    {PROFILE.whatsappLocal}
                  </span>
                </div>
                <div className="flex items-end justify-between border-b border-dotted border-[#2d3330] pb-[2px] gap-1">
                  <span className="text-[#4a524d]">Role</span>
                  <span className="font-semibold text-[#111513] whitespace-nowrap">Brand &amp; UI</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
