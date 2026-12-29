import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { FadeIn } from './MotionPrimitives';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-10 -mt-8 sm:-mt-10 md:-mt-12 w-full bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={34}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20 md:mb-24"
            style={{ fontSize: 'clamp(3rem, 11.5vw, 9.5rem)' }}
          >
            Services
          </h2>
        </FadeIn>

        <div className="border-t border-[#0C0C0C]/15">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.number} delay={index * 0.08} y={24}>
              <div className="group flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-10 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15">
                <div className="flex items-start sm:items-center gap-5 sm:gap-8 md:gap-12">
                  <span
                    className="font-black text-[#0C0C0C] leading-none shrink-0 tabular-nums"
                    style={{ fontSize: 'clamp(2.6rem, 8.5vw, 7.5rem)' }}
                  >
                    {service.number}
                  </span>

                  <div className="flex flex-col gap-1.5 sm:gap-2">
                    <h3
                      className="font-semibold uppercase tracking-tight text-[#0C0C0C] leading-tight"
                      style={{ fontSize: 'clamp(1.15rem, 2.2vw, 2rem)' }}
                    >
                      {service.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#1a5a40]">
                      {service.sinhalaHint}
                    </p>
                    <p
                      className="text-[#0C0C0C]/70 font-light leading-relaxed max-w-2xl mt-1"
                      style={{ fontSize: 'clamp(0.9rem, 1.45vw, 1.15rem)' }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                <a
                  href={service.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start md:self-center shrink-0 min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0C0C0C]/25 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#0C0C0C] hover:bg-[#0C0C0C] hover:text-white transition-colors whitespace-nowrap"
                >
                  Ask on WhatsApp
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
