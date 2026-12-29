import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Play } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectShowcaseItem,
} from '../data/portfolioData';
import { filterItemsByCategory } from '../utils/whatsapp';
import { FadeIn, LiveProjectButton } from './MotionPrimitives';

interface ProjectCardProps {
  project: ProjectShowcaseItem;
  index: number;
  total: number;
  onPreview: (project: ProjectShowcaseItem) => void;
}

function StickyProjectCard({ project, index, total, onPreview }: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - Math.min(total - 1 - index, 3) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={wrapperRef}
      className="relative md:sticky md:top-20 lg:top-24 min-h-0 flex items-start justify-center py-4 md:py-0"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        style={{
          scale: prefersReduced ? 1 : scale,
          marginTop: index > 0 ? `${Math.min(index * 12, 36)}px` : 0,
        }}
        className="w-full max-w-[1280px] rounded-[34px] sm:rounded-[46px] md:rounded-[52px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-8 shadow-[0_-14px_44px_rgba(0,0,0,0.45)]"
      >
        {/* Card Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 sm:mb-7">
          <div className="flex items-center gap-4 sm:gap-7">
            <span
              className="font-black text-[#D7E2EA] leading-none tabular-nums"
              style={{ fontSize: 'clamp(2.4rem, 6vw, 4.75rem)' }}
            >
              {project.number}
            </span>
            <div>
              <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-[#9fd8bf]">
                {project.category} · {project.durationLabel}
              </p>
              <h3
                className="font-bold uppercase tracking-tight text-white leading-tight"
                style={{ fontSize: 'clamp(1.3rem, 2.5vw, 2.25rem)' }}
              >
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LiveProjectButton label="Preview Video" onClick={() => onPreview(project)} />
            <a
              href={project.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center rounded-full bg-[#facc15] text-[#0d0f0e] font-bold uppercase tracking-wider px-6 py-2.5 text-xs sm:text-sm hover:bg-[#fde047] transition-colors whitespace-nowrap"
            >
              Order Similar
            </a>
          </div>
        </div>

        {/* Full-Width 16:9 Live Looping Video Showcase */}
        <button
          type="button"
          onClick={() => onPreview(project)}
          aria-label={`Play ${project.title} video in fullscreen preview`}
          className="group relative block w-full aspect-[16/9] rounded-[22px] sm:rounded-[30px] overflow-hidden bg-[#101211] border border-white/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <video
            src={project.video}
            poster={project.poster}
            aria-label={project.posterAlt}
            autoPlay={!prefersReduced}
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />

          {/* Subtle hover overlay affordance */}
          <div className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all w-16 h-16 rounded-full bg-white/95 text-[#0d0f0e] flex items-center justify-center shadow-xl">
              <Play className="w-6 h-6 ml-0.5 fill-current" />
            </span>
          </div>
        </button>

        {/* Clean concise description line */}
        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#D7E2EA]/80 leading-relaxed max-w-3xl">
          {project.summary}
        </p>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectShowcaseItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const filteredProjects = filterItemsByCategory(PROJECTS, activeCategory);

  return (
    <section
      id="projects"
      className="relative z-20 -mt-10 sm:-mt-12 md:-mt-14 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-28"
    >
      <div className="max-w-[1280px] mx-auto">
        <FadeIn delay={0} y={36}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-8 sm:mb-10"
            style={{ fontSize: 'clamp(3rem, 11.5vw, 9.5rem)' }}
          >
            Projects
          </h2>
        </FadeIn>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10 sm:mb-14"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;
            const isSelected = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[44px] px-5 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#facc15] text-[#0d0f0e] border-[#facc15]'
                    : 'bg-transparent text-[#D7E2EA] border-[#D7E2EA]/30 hover:border-[#D7E2EA] hover:bg-white/5'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-8 md:gap-12">
          {filteredProjects.map((project, idx) => (
            <StickyProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={filteredProjects.length}
              onPreview={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
