import React, { useEffect, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Film,
  Mail,
  Layers,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';

const VideoModal = ({ project, onClose, onSelectProject }) => {
  const currentIndex = project
    ? PROJECTS_DATA.findIndex((p) => p.id === project.id)
    : -1;

  const handlePrev = useCallback(() => {
    if (currentIndex === -1) return;
    const prevIndex = (currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    onSelectProject(PROJECTS_DATA[prevIndex]);
  }, [currentIndex, onSelectProject]);

  const handleNext = useCallback(() => {
    if (currentIndex === -1) return;
    const nextIndex = (currentIndex + 1) % PROJECTS_DATA.length;
    onSelectProject(PROJECTS_DATA[nextIndex]);
  }, [currentIndex, onSelectProject]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, handlePrev, handleNext, onClose]);

  if (!project) return null;

  const youtubeUrl = project.isShort
    ? `https://www.youtube.com/shorts/${project.youtubeId}`
    : `https://www.youtube.com/watch?v=${project.youtubeId}`;

  return (
    <div
      className="fixed inset-0 z-[1100] bg-[#050403]/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Lecture de ${project.title}`}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] bg-[#100D11] border border-[#F4EFE6]/20 shadow-[0_30px_100px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full h-1 palette-bar" aria-hidden="true" />
        {/* Top Cinema Monitor HUD */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#F4EFE6]/12 bg-[#080709] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FF3B1F] text-[#080709] font-bold shrink-0">
              <Film className="w-3.5 h-3.5" />
              <span>{project.code}</span>
            </span>
            <span className="text-[#73D2DE] hidden sm:inline">{project.fps}</span>
            <span className="text-[#F4EFE6]/20 hidden sm:inline">/</span>
            <span className="text-[#FFBC42] hidden md:inline">
              {project.isShort ? '9:16 VERTICAL' : '16:9 CINEMA'}
            </span>
            <span className="text-[#F4EFE6]/20 hidden md:inline">/</span>
            <span className="text-[#F4EFE6] truncate font-sans font-medium text-xs">
              {project.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="font-mono text-[11px] text-[#F3EDE2]/45 mr-1 hidden sm:inline">
              {String(currentIndex + 1).padStart(2, '0')} / {String(PROJECTS_DATA.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={handlePrev}
              className="p-2 border border-[#F3EDE2]/15 hover:border-[#F3EDE2] text-[#F3EDE2]/80 hover:text-[#F3EDE2] transition-colors cursor-pointer"
              title="Projet précédent (←)"
              aria-label="Projet précédent"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-2 border border-[#F3EDE2]/15 hover:border-[#F3EDE2] text-[#F3EDE2]/80 hover:text-[#F3EDE2] transition-colors cursor-pointer"
              title="Projet suivant (→)"
              aria-label="Projet suivant"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 bg-[#F3EDE2] hover:bg-[#FF3B1F] text-[#070605] text-xs font-mono font-bold transition-colors cursor-pointer"
              aria-label="Fermer le lecteur"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">ESC</span>
            </button>
          </div>
        </div>

        {/* Main Screening Content */}
        <div className="overflow-y-auto grid grid-cols-1 lg:grid-cols-12 flex-1">
          {/* Video Player Stage */}
          <div
            className={`${
              project.isShort
                ? 'lg:col-span-6 bg-[#050403] flex items-center justify-center p-4 sm:p-6'
                : 'lg:col-span-8 bg-black flex items-center justify-center'
            } border-b lg:border-b-0 lg:border-r border-[#F3EDE2]/12`}
          >
            {project.isShort ? (
              <div className="w-full max-w-[320px] sm:max-w-[340px] aspect-[9/16] overflow-hidden border border-[#F3EDE2]/20 shadow-[0_0_60px_rgba(255,59,31,0.18)] bg-black">
                <iframe
                  key={project.youtubeId}
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="w-full aspect-video bg-black">
                <iframe
                  key={project.youtubeId}
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                  title={project.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          {/* Post-Production Breakdown Sidebar */}
          <div
            className={`${
              project.isShort ? 'lg:col-span-6' : 'lg:col-span-4'
            } p-5 sm:p-7 flex flex-col justify-between gap-6 bg-[#0F0D0B]`}
          >
            <div className="space-y-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF3B1F] font-bold block mb-2">
                  {project.category}
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-[#F3EDE2] leading-tight">
                  {project.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#F3EDE2]/72 font-light leading-relaxed">
                {project.description}
              </p>

              {/* Recruiter Value Highlight */}
              <div className="p-4 border-l-2 border-[#FFBC42] bg-[#8F2D56]/20">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFBC42] font-bold mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Intérêt pour votre équipe</span>
                </div>
                <p className="text-xs text-[#F4EFE6]/90 leading-relaxed font-light">
                  {project.recruiterImpact}
                </p>
              </div>

              {/* Role & Tools */}
              <div className="space-y-3 pt-1">
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#F3EDE2]/45 mb-1">
                    Rôle sur le projet
                  </span>
                  <p className="text-xs text-[#F3EDE2] font-medium">{project.role}</p>
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#F3EDE2]/45 mb-2">
                    <Layers className="w-3 h-3" />
                    <span>Outils &amp; savoir-faire</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`text-[10px] font-mono font-bold px-2.5 py-1 border ${
                          tool === 'After Effects'
                            ? 'bg-[#8F2D56]/35 border-[#8F2D56] text-[#FFBC42]'
                            : 'bg-[#218380]/30 border-[#218380] text-[#73D2DE]'
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                    {project.competencies.map((comp) => (
                      <span
                        key={comp}
                        className="text-[10px] font-mono px-2.5 py-1 border border-[#F3EDE2]/14 text-[#F3EDE2]/75"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-[#F3EDE2]/12 flex flex-col gap-2.5">
              <a
                href="#contact"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#F3EDE2] text-[#070605] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Échanger pour une alternance</span>
              </a>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-[#F3EDE2]/20 hover:border-[#F3EDE2] text-[#F3EDE2]/80 hover:text-[#F3EDE2] px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors"
              >
                <span>Ouvrir sur YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
