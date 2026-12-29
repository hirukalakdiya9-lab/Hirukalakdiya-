import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { MARQUEE_ROW_1, MARQUEE_ROW_2, MarqueeTile } from '../data/portfolioData';

function TileCard({ tile }: { tile: MarqueeTile }) {
  if (tile.type === 'poster') {
    const themeClasses =
      tile.theme === 'emerald'
        ? 'bg-gradient-to-br from-[#0b2f20] via-[#14503a] to-[#1d6b4d] text-white border border-white/15'
        : tile.theme === 'yellow'
        ? 'bg-[#facc15] text-[#0d0f0e]'
        : 'bg-[#141414] text-[#D7E2EA] border border-white/15';

    return (
      <div
        className={`w-[290px] sm:w-[360px] md:w-[420px] h-[195px] sm:h-[235px] md:h-[270px] shrink-0 rounded-2xl flex flex-col items-center justify-center px-8 text-center ${themeClasses}`}
      >
        <span className="font-anton uppercase tracking-tight leading-none text-3xl sm:text-4xl md:text-[2.85rem]">
          {tile.title}
        </span>
        <span
          className={`mt-3 text-xs sm:text-sm font-medium tracking-wider uppercase ${
            tile.theme === 'yellow' ? 'text-[#0d0f0e]/80' : 'text-white/75'
          }`}
        >
          {tile.subtitle}
        </span>
      </div>
    );
  }

  return (
    <div className="w-[290px] sm:w-[360px] md:w-[420px] h-[195px] sm:h-[235px] md:h-[270px] shrink-0 rounded-2xl overflow-hidden bg-[#141414] border border-white/10">
      <img
        src={tile.image}
        alt={tile.alt ?? 'Hiruka Lakdiya showcase visual'}
        loading="lazy"
        referrerPolicy="no-referrer"
        style={{ objectPosition: tile.objectPosition ?? 'center center' }}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export function MarqueeSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const raw = (window.innerHeight - rect.top) * 0.28;
      setOffset(raw);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [prefersReduced]);

  const row1Items = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2Items = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <section
      id="showcase-strip"
      ref={sectionRef}
      aria-label="Featured Banners and Visual Showcase"
      className="relative w-full bg-[#0C0C0C] pt-16 sm:pt-24 md:pt-32 pb-10 sm:pb-14 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <div
          className="flex items-center gap-3 will-change-transform"
          style={{
            transform: prefersReduced
              ? 'translateX(-120px)'
              : `translate3d(${(offset - 360).toFixed(1)}px, 0, 0)`,
          }}
        >
          {row1Items.map((tile, idx) => (
            <TileCard key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>

        <div
          className="flex items-center gap-3 will-change-transform"
          style={{
            transform: prefersReduced
              ? 'translateX(-220px)'
              : `translate3d(${(-(offset - 120)).toFixed(1)}px, 0, 0)`,
          }}
        >
          {row2Items.map((tile, idx) => (
            <TileCard key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
