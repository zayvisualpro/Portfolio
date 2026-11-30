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
      className="fixed inset-0 z-[1100] bg-[#050608]/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Lecture de ${project.title}`}
    >
      <div
        className="w-full max-w-6xl max-h-[92vh] bg-[#0F1117] border border-white/15 rounded-2xl sm:rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Cinema Monitor HUD */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0A0B0F] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E03A3A]/15 border border-[#E03A3A]/35 text-[#FF5555] font-semibold shrink-0">
              <Film className="w-3.5 h-3.5" />
              <span>{project.code}</span>
            </span>
            <span className="text-white/50 hidden sm:inline">{project.fps}</span>
            <span className="text-white/20 hidden sm:inline">•</span>
            <span className="text-white/60 hidden md:inline">{project.isShort ? '9:16 VERTICAL' : '16:9 CINEMA'}</span>
            <span className="text-white/20 hidden md:inline">•</span>
            <span className="text-white/80 truncate font-sans font-medium text-xs">
              {project.shortTitle}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="font-mono text-[11px] text-white/40 mr-1 hidden sm:inline">
              {String(currentIndex + 1).padStart(2, '0')} / {String(PROJECTS_DATA.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={handlePrev}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 hover:text-white transition-colors cursor-pointer"
              title="Projet précédent (←)"
              aria-label="Projet précédent"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/75 hover:text-white transition-colors cursor-pointer"
              title="Projet suivant (→)"
              aria-label="Projet suivant"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="ml-1 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-[#E03A3A] text-white text-xs font-mono transition-colors cursor-pointer"
              aria-label="Fermer le lecteur"
            >
              <X className="w-4 h-4" />
              <span className="hidden sm:inline">ESC</span>
            </button>
          </div>
        </div>

        {/* Main Screening Content */}
        <div
          className={`overflow-y-auto grid grid-cols-1 ${
            project.isShort ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
          } flex-1`}
        >
          {/* Video Player Stage */}
          <div
            className={`${
              project.isShort
                ? 'lg:col-span-6 bg-[#060709] flex items-center justify-center p-4 sm:p-6'
                : 'lg:col-span-8 bg-black flex items-center justify-center'
            } border-b lg:border-b-0 lg:border-r border-white/10`}
          >
            {project.isShort ? (
              <div className="w-full max-w-[320px] sm:max-w-[340px] aspect-[9/16] rounded-2xl overflow-hidden border border-white/15 shadow-[0_0_60px_rgba(224,58,58,0.18)] bg-black">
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
            } p-5 sm:p-7 flex flex-col justify-between gap-6 bg-[#101218]`}
          >
            <div className="space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.22em] text-[#FF5555] font-semibold mb-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E03A3A]" />
                  {project.category}
                </span>
                <h3 className="font-serif italic text-2xl sm:text-3xl text-white leading-tight">
                  {project.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                {project.description}
              </p>

              {/* Recruiter Value Highlight */}
              <div className="p-4 rounded-xl bg-[#E03A3A]/[0.08] border border-[#E03A3A]/25">
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-[#FF6B6B] font-semibold mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Intérêt pour votre équipe</span>
                </div>
                <p className="text-xs text-white/85 leading-relaxed font-light">
                  {project.recruiterImpact}
                </p>
              </div>

              {/* Role & Tools */}
              <div className="space-y-3 pt-1">
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">
                    Rôle sur le projet
                  </span>
                  <p className="text-xs text-white/90 font-medium">{project.role}</p>
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-white/40 mb-2">
                    <Layers className="w-3 h-3" />
                    <span>Outils & savoir-faire mobilisés</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md border ${
                          tool === 'After Effects'
                            ? 'bg-[#CF96FD]/15 border-[#CF96FD]/35 text-[#E1BFFF]'
                            : 'bg-[#9999FF]/15 border-[#9999FF]/35 text-[#C2C2FF]'
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                    {project.competencies.map((comp) => (
                      <span
                        key={comp}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/75"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
              <a
                href="#contact"
                onClick={onClose}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#E03A3A] hover:bg-[#c92a2a] text-white px-5 py-3 rounded-xl text-xs uppercase tracking-[0.14em] font-semibold transition-all shadow-[0_0_25px_rgba(224,58,58,0.3)]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Échanger pour une alternance</span>
              </a>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white px-5 py-2.5 rounded-xl text-xs font-medium transition-colors"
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
