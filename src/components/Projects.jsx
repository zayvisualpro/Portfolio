import React, { useState } from 'react';
import {
  Play,
  ExternalLink,
  Sparkles,
  Film,
  Maximize2,
  ArrowUpRight,
} from 'lucide-react';
import { PROFILE, PROJECTS_DATA } from '../data/portfolioData';
import { handleSpotlightMove } from '../hooks/useScrollReveal';

const Projects = ({ onSelectProject }) => {
  const [filter, setFilter] = useState('Tous');

  const showreel = PROJECTS_DATA[0];
  const categories = ['Tous', 'Showreel', 'Interview', 'YouTube', 'Motion Design', 'Shorts', 'Gaming'];

  const getCategoryCount = (cat) =>
    cat === 'Tous' ? PROJECTS_DATA.length : PROJECTS_DATA.filter((p) => p.tag === cat).length;

  const filteredProjects =
    filter === 'Tous' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.tag === filter);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-[#0D0F13] relative border-t border-white/5 overflow-hidden"
    >
      {/* Subtle Ambient Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[260px] bg-[#E03A3A]/[0.06] blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 reveal-init">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#FF5555] font-semibold inline-flex items-center gap-2 mb-2">
              <Film className="w-3.5 h-3.5" />
              <span>01 // SHOWREEL &amp; RÉALISATIONS</span>
            </span>
            <h2 className="font-serif italic text-4xl sm:text-6xl text-white font-normal leading-tight">
              Démonstrations de Montage
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-white/60 leading-relaxed font-light">
            Cliquez sur n&apos;importe quelle réalisation pour ouvrir le lecteur cinéma grand écran
            et consulter le détail du travail effectué en post-production.
          </p>
        </div>

        {/* FLAGSHIP FEATURED SHOWREEL SPOTLIGHT */}
        <div
          onMouseMove={handleSpotlightMove}
          className="studio-card rounded-3xl overflow-hidden mb-16 reveal-init group"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Large 16:9 Showreel Cinema Frame */}
            <button
              type="button"
              onClick={() => onSelectProject(showreel)}
              className="lg:col-span-7 relative aspect-video lg:aspect-auto min-h-[260px] sm:min-h-[340px] bg-black overflow-hidden text-left cursor-pointer group/reel"
              aria-label="Lancer le Showreel 2026 en grand écran"
            >
              <img
                src={showreel.thumbnail}
                alt={showreel.title}
                className="w-full h-full object-cover group-hover/reel:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/90 via-black/30 to-black/25 group-hover/reel:via-black/15 transition-colors" />

              {/* Viewfinder HUD Brackets */}
              <div className="absolute inset-4 sm:inset-5 pointer-events-none opacity-45 group-hover/reel:opacity-90 transition-opacity">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/80" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/80" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/80" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/80" />
              </div>

              {/* Top Left HUD Pill */}
              <div className="absolute top-5 left-5 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/90">
                <span className="w-2 h-2 rounded-full bg-[#E03A3A]" />
                <span className="font-semibold">BANDE DÉMO OFFICIELLE</span>
                <span className="text-white/35">•</span>
                <span>{showreel.fps}</span>
              </div>

              {/* Center Play Pill */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <div className="w-20 h-20 rounded-full bg-[#E03A3A] text-white flex items-center justify-center shadow-[0_0_50px_rgba(224,58,58,0.65)] group-hover/reel:scale-110 transition-all duration-300 border-2 border-white/25">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-[0.2em] text-white/90">
                  Lancer la projection
                </span>
              </div>

              {/* Bottom Timecode */}
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-mono text-white/70">
                <span>{showreel.code} // 16:9 MASTER</span>
                <span className="inline-flex items-center gap-1 text-white/85">
                  <Maximize2 className="w-3 h-3" />
                  <span>Plein écran</span>
                </span>
              </div>
            </button>

            {/* Right: Editorial Breakdown */}
            <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#101218]/95">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#E03A3A]/15 border border-[#E03A3A]/30 text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF6B6B] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  <span>À voir en priorité</span>
                </span>

                <h3 className="font-serif italic text-3xl sm:text-4xl text-white leading-tight">
                  Showreel 2026
                </h3>

                <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                  {showreel.description}
                </p>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[#FF5555] mb-1">
                    Ce que cela démontre
                  </span>
                  <p className="text-xs text-white/80 font-light leading-relaxed">
                    {showreel.recruiterImpact}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {showreel.tools.map((tool) => (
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
                  {showreel.competencies.slice(0, 3).map((comp) => (
                    <span
                      key={comp}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/70"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectProject(showreel)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-[#0B0C0E] hover:bg-[#E03A3A] hover:text-white px-5 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-bold transition-all duration-300 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Visionner le Showreel</span>
                </button>
                <a
                  href={`https://www.youtube.com/watch?v=${showreel.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 text-xs text-white/80 hover:text-white transition-colors"
                  title="Voir sur YouTube"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar with Live Project Counts */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10 reveal-init">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = filter === cat;
              const count = getCategoryCount(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#0B0C0E] font-bold shadow-lg shadow-white/10'
                      : 'bg-white/[0.03] text-white/60 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      isSelected ? 'bg-black/15 text-black' : 'bg-white/10 text-white/55'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-[11px] font-mono text-white/40 uppercase tracking-wider">
            {filteredProjects.length} {filteredProjects.length > 1 ? 'projets affichés' : 'projet affiché'}
          </span>
        </div>

        {/* Projects Gallery Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <article
              key={`${filter}-${project.id}`}
              onMouseMove={handleSpotlightMove}
              style={{ animationDelay: `${index * 70}ms` }}
              className="studio-card rounded-2xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-400 animate-card-appear"
            >
              <div>
                {/* Clickable Cinema Thumbnail -> Opens Screening Lightbox */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="relative w-full aspect-video bg-black overflow-hidden block text-left cursor-pointer group/thumb"
                  aria-label={`Ouvrir ${project.title} en mode lecture`}
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover/thumb:scale-108 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/90 via-black/25 to-transparent group-hover/thumb:via-black/15 transition-colors" />

                  {/* Viewfinder Corner Brackets */}
                  <div className="absolute inset-4 pointer-events-none opacity-35 group-hover/thumb:opacity-90 transition-opacity duration-300">
                    <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-white/80" />
                    <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-white/80" />
                    <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-white/80" />
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-white/80" />
                  </div>

                  {/* Film Meta Badges */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 text-[10px] tracking-widest uppercase font-mono text-white/85 bg-black/75 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/15">
                    <span>{project.code}</span>
                    <span className="text-white/35">•</span>
                    <span>{project.fps}</span>
                  </div>

                  <div className="absolute top-4 right-4 flex items-center gap-1.5">
                    <span
                      className={`text-[10px] uppercase tracking-wider font-mono font-semibold px-2.5 py-1 rounded-md shadow-lg ${
                        project.isShort
                          ? 'bg-[#CF96FD]/90 text-[#0B0C0E]'
                          : 'bg-[#E03A3A]/90 text-white'
                      }`}
                    >
                      {project.isShort ? '9:16 Short' : '16:9'}
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/95 text-[#0B0C0E] flex items-center justify-center group-hover/thumb:scale-115 group-hover/thumb:bg-[#E03A3A] group-hover/thumb:text-white transition-all duration-300 shadow-2xl">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </div>
                  </div>
                </button>

                {/* Project Body */}
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#FF5555] font-semibold inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E03A3A]" />
                      {project.category}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className={`text-[9.5px] font-mono font-semibold px-2 py-0.5 rounded border ${
                            tool === 'After Effects'
                              ? 'bg-[#CF96FD]/12 border-[#CF96FD]/35 text-[#E1BFFF]'
                              : 'bg-[#9999FF]/12 border-[#9999FF]/35 text-[#C2C2FF]'
                          }`}
                        >
                          {tool === 'After Effects' ? 'Ae' : 'Pr'}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="font-serif italic text-2xl sm:text-[1.7rem] text-white mb-2.5 leading-snug group-hover:text-white transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-white/65 text-xs sm:text-[13px] leading-relaxed font-light mb-4">
                    {project.description}
                  </p>

                  {/* Compact Recruiter Takeaway */}
                  <p className="text-[11.5px] text-white/80 font-light leading-relaxed pl-3 border-l-2 border-[#E03A3A]/60 mb-4">
                    {project.recruiterImpact}
                  </p>

                  {/* Competencies Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.competencies.map((comp) => (
                      <span
                        key={comp}
                        className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-white/70"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 sm:px-7 py-4 border-t border-white/[0.07] flex items-center justify-between gap-3 text-xs bg-black/25">
                <span className="font-light text-white/50 text-[11px] truncate">
                  {project.role}
                </span>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 text-white hover:text-[#FF5555] font-semibold text-xs transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Regarder</span>
                  </button>
                  <span className="text-white/15">|</span>
                  <a
                    href={
                      project.isShort
                        ? `https://www.youtube.com/shorts/${project.youtubeId}`
                        : `https://www.youtube.com/watch?v=${project.youtubeId}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/55 hover:text-white transition-colors inline-flex items-center gap-1 text-[11px]"
                    title="Ouvrir sur YouTube"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full YouTube Playlist Banner */}
        <div
          onMouseMove={handleSpotlightMove}
          className="mt-14 p-7 sm:p-9 rounded-2xl studio-card flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left reveal-init"
        >
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FF5555] font-semibold block mb-1">
              CATALOGUE COMPLET
            </span>
            <h4 className="font-serif italic text-2xl sm:text-3xl text-white mb-1">
              Explorer Davantage de Créations
            </h4>
            <p className="text-xs sm:text-sm text-white/60 font-light">
              Retrouvez l&apos;intégralité de mes montages, shorts et projets motion design dans ma
              playlist YouTube dédiée.
            </p>
          </div>
          <a
            href={PROFILE.youtubePlaylistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#0B0C0E] hover:bg-[#E03A3A] hover:text-white px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.14em] font-bold transition-all duration-300 hover:scale-105 shadow-lg shrink-0"
          >
            <span>Ouvrir la Playlist</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
