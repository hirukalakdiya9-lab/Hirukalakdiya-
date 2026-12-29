import { PROFILE } from '../data/portfolioData';
import { AnimatedText, ContactButton, FadeIn } from './MotionPrimitives';

interface AboutSectionProps {
  onContactClick: () => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative w-full min-h-[82vh] md:min-h-screen bg-[#0C0C0C] flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 sm:py-28 overflow-hidden"
    >
      {/* 4 subtle corner geometric studio emblems (metallic SVG art replacing Jack's external PNGs) */}
      <FadeIn
        delay={0.08}
        x={-60}
        y={0}
        duration={0.9}
        className="hidden sm:block pointer-events-none absolute top-[6%] left-[2%] md:left-[5%] w-[105px] md:w-[155px] opacity-85"
      >
        <svg viewBox="0 0 140 140" fill="none" aria-hidden="true" className="w-full h-auto">
          <defs>
            <linearGradient id="orbGrad1" x1="20" y1="20" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BBCCD7" />
              <stop offset="55%" stopColor="#26312d" />
              <stop offset="100%" stopColor="#0f3d2a" />
            </linearGradient>
          </defs>
          <path
            d="M78 18C47.5 18 23 42.5 23 73s24.5 55 55 55c22.5 0 41.8-13.4 50.4-32.7-6.3 2.5-13.2 3.8-20.4 3.8-30.4 0-55-24.6-55-55 0-9.3 2.3-18.1 6.4-25.8A54.4 54.4 0 0 1 78 18Z"
            fill="url(#orbGrad1)"
          />
        </svg>
      </FadeIn>

      <FadeIn
        delay={0.14}
        x={60}
        y={0}
        duration={0.9}
        className="hidden sm:block pointer-events-none absolute top-[6%] right-[2%] md:right-[5%] w-[105px] md:w-[155px] opacity-85"
      >
        <svg viewBox="0 0 140 140" fill="none" aria-hidden="true" className="w-full h-auto">
          <defs>
            <linearGradient id="cubeTop" x1="30" y1="20" x2="110" y2="75" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#b08b06" />
            </linearGradient>
            <linearGradient id="cubeSide" x1="70" y1="65" x2="115" y2="122" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1d6b4d" />
              <stop offset="100%" stopColor="#0b2f20" />
            </linearGradient>
          </defs>
          <polygon points="70,18 118,46 70,74 22,46" fill="url(#cubeTop)" />
          <polygon points="22,46 70,74 70,124 22,96" fill="#2d3336" />
          <polygon points="118,46 70,74 70,124 118,96" fill="url(#cubeSide)" />
        </svg>
      </FadeIn>

      <FadeIn
        delay={0.22}
        x={-60}
        y={0}
        duration={0.9}
        className="hidden sm:block pointer-events-none absolute bottom-[8%] left-[4%] md:left-[8%] w-[95px] md:w-[140px] opacity-80"
      >
        <svg viewBox="0 0 140 140" fill="none" aria-hidden="true" className="w-full h-auto">
          <defs>
            <linearGradient id="ringGrad" x1="20" y1="20" x2="120" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d7e2ea" />
              <stop offset="100%" stopColor="#1a5a40" />
            </linearGradient>
          </defs>
          <circle cx="70" cy="70" r="44" stroke="url(#ringGrad)" strokeWidth="20" />
        </svg>
      </FadeIn>

      <FadeIn
        delay={0.28}
        x={60}
        y={0}
        duration={0.9}
        className="hidden sm:block pointer-events-none absolute bottom-[8%] right-[4%] md:right-[8%] w-[100px] md:w-[148px] opacity-85"
      >
        <svg viewBox="0 0 140 140" fill="none" aria-hidden="true" className="w-full h-auto">
          <defs>
            <linearGradient id="prismGrad" x1="25" y1="20" x2="115" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9fd8bf" />
              <stop offset="50%" stopColor="#14503a" />
              <stop offset="100%" stopColor="#0C0C0C" />
            </linearGradient>
          </defs>
          <rect x="28" y="28" width="84" height="84" rx="22" transform="rotate(24 70 70)" fill="url(#prismGrad)" />
          <rect x="44" y="44" width="52" height="52" rx="14" transform="rotate(-12 70 70)" fill="#facc15" opacity="0.88" />
        </svg>
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center text-center gap-10 sm:gap-12 md:gap-14 max-w-4xl">
        <FadeIn delay={0} y={36}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 11.5vw, 9.5rem)' }}
          >
            About me
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-6">
          <AnimatedText
            text={PROFILE.aboutParagraph}
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[600px]"
          />
          <p className="text-sm sm:text-base text-[#9fd8bf] font-normal max-w-[520px]">
            {PROFILE.sinhalaIntro}
          </p>
        </div>

        <FadeIn delay={0.18} y={24}>
          <ContactButton label="Contact Me" onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
}
