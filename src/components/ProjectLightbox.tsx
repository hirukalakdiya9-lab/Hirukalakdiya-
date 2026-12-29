import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProjectShowcaseItem } from '../data/portfolioData';

interface ProjectLightboxProps {
  project: ProjectShowcaseItem | null;
  onClose: () => void;
}

export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#111312] border border-[#D7E2EA]/25 rounded-[28px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9fd8bf]">
              {project.number} · {project.category}
            </p>
            <h3 id="lightbox-title" className="text-xl sm:text-2xl font-bold uppercase text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 flex flex-col gap-5">
          <div className="w-full aspect-[16/9] max-h-[65vh] rounded-2xl overflow-hidden bg-[#080808] flex items-center justify-center">
            <video
              key={project.id}
              src={project.video}
              poster={project.poster}
              aria-label={project.posterAlt}
              controls
              autoPlay
              loop
              playsInline
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-[#D7E2EA]/85 leading-relaxed max-w-2xl">
              {project.summary}
            </p>

            <a
              href={project.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#facc15] text-[#0d0f0e] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#fde047] transition-colors whitespace-nowrap shrink-0"
            >
              Request Similar on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
