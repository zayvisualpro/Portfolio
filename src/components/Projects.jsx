import React, { useState } from 'react';
import {
  Play,
  ArrowUpRight,
  LayoutGrid,
  List,
  Maximize2,
  ExternalLink,
} from 'lucide-react';
import { PROFILE, PROJECTS_DATA } from '../data/portfolioData';

const TAG_COLORS = {
  Showreel: '#FF3B1F',
  Interview: '#218380',
  YouTube: '#FFBC42',
  'Motion Design': '#8F2D56',
  Shorts: '#73D2DE',
  Gaming: '#FFBC42',
};

const Projects = ({ onSelectProject }) => {
  const [filter, setFilter] = useState('Tous');
  const [viewMode, setViewMode] = useState('grid');
  const [hoveredRow, setHoveredRow] = useState(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const showreel = PROJECTS_DATA[0];
  const categories = ['Tous', 'Showreel', 'Interview', 'YouTube', 'Motion Design', 'Shorts', 'Gaming'];

  const getCategoryCount = (cat) =>
    cat === 'Tous' ? PROJECTS_DATA.length : PROJECTS_DATA.filter((p) => p.tag === cat).length;

  const filteredProjects =
    filter === 'Tous' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.tag === filter);

  const getColSpan = (index) => {
    const pattern = [
      'lg:col-span-7',
      'lg:col-span-5',
      'lg:col-span-5',
      'lg:col-span-7',
      'lg:col-span-6',
      'lg:col-span-6',
    ];
    return pattern[index % pattern.length];
  };

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-[#080709] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Editorial Section Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-14 border-b border-[#F4EFE6]/15 reveal-init">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#FFBC42] font-semibold block mb-3">
              02 // ARCHIVES &amp; FILMS SÉLECTIONNÉS
            </span>
            <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,5.5vw,4.5rem)] tracking-[-0.035em] text-[#F4EFE6] leading-[0.92]">
              PLAN-CONTACT{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#FF3B1F]">
                &amp; Showreel
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs sm:text-sm text-[#F4EFE6]/68 font-light leading-relaxed mb-4">
              Chaque plan s&apos;ouvre en salle de projection cinéma (16:9 ou moniteur vertical
              9:16) avec le détail du travail effectué en post-production.
            </p>
            <div className="inline-flex border border-[#73D2DE]/35 bg-[#100D11]">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#73D2DE] text-[#080709] font-bold'
                    : 'text-[#F4EFE6]/65 hover:text-[#73D2DE]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Plan-Contact</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  viewMode === 'index'
                    ? 'bg-[#73D2DE] text-[#080709] font-bold'
                    : 'text-[#F4EFE6]/65 hover:text-[#73D2DE]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Index Réalisateur</span>
              </button>
            </div>
          </div>
        </div>

        {/* FLAGSHIP ANAMORPHIC 35MM SHOWREEL 2026 SHOWCASE */}
        <div className="mb-16 border border-[#F4EFE6]/18 bg-[#100D11] reveal-init">
          <div className="w-full h-1 palette-bar" aria-hidden="true" />
          <div className="px-4 sm:px-6 py-2.5 border-b border-[#F4EFE6]/12 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.22em] text-[#F4EFE6]/60 uppercase">
            <div className="flex items-center gap-3">
              <span className="text-[#FF3B1F] font-bold">FRAME 00A</span>
              <span>•</span>
              <span className="text-[#F4EFE6]">BANDE DÉMO OFFICIELLE 2026</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#73D2DE]">{showreel.fps}</span>
              <span>•</span>
              <span className="text-[#FFBC42]">AFTER EFFECTS + PREMIERE PRO</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Widescreen Cinema Trigger */}
            <button
              type="button"
              data-cursor="play"
              onClick={() => onSelectProject(showreel)}
              className="lg:col-span-8 relative aspect-video lg:aspect-[21/10] bg-black overflow-hidden text-left group cursor-pointer border-b lg:border-b-0 lg:border-r border-[#F4EFE6]/12"
              aria-label="Lancer le Showreel 2026 en plein écran"
            >
              <img
                src={showreel.thumbnail}
                alt={showreel.title}
                className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/92 via-[#080709]/25 to-[#080709]/30 group-hover:via-transparent transition-colors" />

              {/* Viewfinder Optical Frame Marks */}
              <div className="absolute inset-5 pointer-events-none opacity-55 group-hover:opacity-100 transition-opacity">
                <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#FFBC42]" />
                <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#73D2DE]" />
                <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#73D2DE]" />
                <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#FFBC42]" />
              </div>

              {/* Center Play Badge */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#FF3B1F] text-[#080709] flex items-center justify-center shadow-[0_0_60px_rgba(255,59,31,0.55)] group-hover:scale-110 group-hover:bg-[#FFBC42] transition-all duration-300">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FFBC42] font-bold block">
                    À REGARDER EN PRIORITÉ
                  </span>
                  <span className="font-serif italic text-3xl sm:text-5xl text-[#F4EFE6] leading-none">
                    Showreel 2026
                  </span>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#73D2DE] border border-[#73D2DE]/40 px-3 py-1.5 bg-[#080709]/80 backdrop-blur-sm">
                  <Maximize2 className="w-3 h-3" />
                  <span>Projection</span>
                </span>
              </div>
            </button>

            {/* Right Editorial Side Panel */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#110D13]">
              <div className="space-y-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#73D2DE] font-semibold">
                  NOTE D&apos;INTENTION // REEL_01
                </div>
                <p className="text-sm text-[#F4EFE6]/80 font-light leading-relaxed">
                  {showreel.description}
                </p>
                <div className="p-4 border-l-2 border-[#FFBC42] bg-[#8F2D56]/18">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#FFBC42] font-bold mb-1">
                    Intérêt Recruteur
                  </span>
                  <p className="text-xs text-[#F4EFE6]/88 font-light leading-relaxed">
                    {showreel.recruiterImpact}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {showreel.competencies.map((comp) => (
                    <span
                      key={comp}
                      className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-[#218380]/55 bg-[#218380]/15 text-[#73D2DE]"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-4 border-t border-[#F4EFE6]/12">
                <button
                  type="button"
                  data-cursor="play"
                  onClick={() => onSelectProject(showreel)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#FFBC42] text-[#080709] px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Voir le Showreel</span>
                </button>
                <a
                  href={`https://www.youtube.com/watch?v=${showreel.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center p-3 border border-[#73D2DE]/35 hover:border-[#73D2DE] text-[#73D2DE] transition-colors"
                  title="Ouvrir sur YouTube"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-5 border-b border-[#F4EFE6]/12 reveal-init">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = filter === cat;
              const count = getCategoryCount(cat);
              const catColor = TAG_COLORS[cat] || '#FF3B1F';
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  style={
                    isSelected
                      ? {
                          backgroundColor: catColor,
                          borderColor: catColor,
                          color: catColor === '#8F2D56' || catColor === '#218380' ? '#F4EFE6' : '#080709',
                        }
                      : undefined
                  }
                  className={`inline-flex items-center gap-2 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] border transition-all cursor-pointer ${
                    isSelected
                      ? 'font-bold'
                      : 'bg-transparent border-[#F4EFE6]/15 text-[#F4EFE6]/65 hover:border-[#FFBC42] hover:text-[#F4EFE6]'
                  }`}
                >
                  <span>{cat}</span>
                  <span className="text-[10px] opacity-75">
                    [{String(count).padStart(2, '0')}]
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#73D2DE]">
            {String(filteredProjects.length).padStart(2, '0')} BOBINE
            {filteredProjects.length > 1 ? 'S' : ''}
          </span>
        </div>

        {/* VIEW 1: ASYMMETRIC BROKEN EDITORIAL CONTACT SHEET */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {filteredProjects.map((project, index) => {
              const accent = TAG_COLORS[project.tag] || '#FF3B1F';
              return (
                <article
                  key={`${filter}-${project.id}`}
                  style={{ animationDelay: `${index * 65}ms` }}
                  className={`${getColSpan(index)} editorial-frame flex flex-col justify-between group animate-card-appear`}
                >
                  <div>
                    {/* Top Frame Number Bar */}
                    <div className="px-4 py-2.5 border-b border-[#F4EFE6]/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]/55 bg-[#0C0A0E]">
                      <div className="flex items-center gap-2.5">
                        <span className="font-bold" style={{ color: accent }}>
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span>{project.code}</span>
                        <span className="text-[#F4EFE6]/20">/</span>
                        <span className="text-[#73D2DE]/80">{project.fps}</span>
                      </div>
                      <span
                        className={`px-2 py-0.5 text-[9px] font-bold ${
                          project.isShort
                            ? 'bg-[#73D2DE] text-[#080709]'
                            : 'bg-[#218380]/25 border border-[#218380] text-[#73D2DE]'
                        }`}
                      >
                        {project.isShort ? '9:16 SHORT' : '16:9 CINEMA'}
                      </span>
                    </div>

                    {/* Clickable Image Stage */}
                    <button
                      type="button"
                      data-cursor="play"
                      onClick={() => onSelectProject(project)}
                      className="relative w-full aspect-video bg-black overflow-hidden block text-left cursor-pointer group/thumb"
                      aria-label={`Visionner ${project.title}`}
                    >
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover/thumb:scale-106 transition-transform duration-700 ease-out"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/88 via-transparent to-transparent opacity-80 group-hover/thumb:opacity-50 transition-opacity" />

                      {/* Corner Brackets */}
                      <div className="absolute inset-3.5 pointer-events-none opacity-0 group-hover/thumb:opacity-95 transition-opacity duration-300">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#FFBC42]" />
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#73D2DE]" />
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#73D2DE]" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#FFBC42]" />
                      </div>

                      {/* Play Button */}
                      <div className="absolute bottom-3.5 right-3.5 w-11 h-11 rounded-full bg-[#FF3B1F] text-[#080709] flex items-center justify-center group-hover/thumb:scale-110 group-hover/thumb:bg-[#FFBC42] transition-all shadow-xl">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>

                      <div className="absolute bottom-3.5 left-4 font-mono text-[10px] tracking-[0.18em] text-[#FFBC42]">
                        TC {project.timecode}
                      </div>
                    </button>

                    {/* Editorial Card Body */}
                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold"
                          style={{ color: accent === '#8F2D56' ? '#FFBC42' : accent }}
                        >
                          {project.category}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {project.tools.map((tool) => (
                            <span
                              key={tool}
                              className={`font-mono text-[9.5px] font-bold px-2 py-0.5 border ${
                                tool === 'After Effects'
                                  ? 'border-[#8F2D56] text-[#FFBC42] bg-[#8F2D56]/35'
                                  : 'border-[#218380] text-[#73D2DE] bg-[#218380]/25'
                              }`}
                            >
                              {tool === 'After Effects' ? 'AE' : 'PR'}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3 className="font-serif italic text-3xl sm:text-[2.15rem] text-[#F4EFE6] leading-[1.08] mb-3 group-hover:text-[#FFBC42] transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-[13px] text-[#F4EFE6]/68 font-light leading-relaxed mb-4">
                        {project.description}
                      </p>

                      <p className="text-[11.5px] text-[#73D2DE]/90 font-light leading-relaxed pl-3 border-l-2 border-[#218380] mb-5">
                        {project.recruiterImpact}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.competencies.map((comp) => (
                          <span
                            key={comp}
                            className="font-mono text-[9.5px] uppercase tracking-wider px-2 py-0.5 border border-[#F4EFE6]/14 text-[#F4EFE6]/70"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Architectural Footer */}
                  <div className="px-6 sm:px-7 py-3.5 border-t border-[#F4EFE6]/10 bg-[#0C0A0E] flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-[#F4EFE6]/50 truncate">{project.role}</span>
                    <div className="flex items-center gap-3 shrink-0">
                      <button
                        type="button"
                        data-cursor="play"
                        onClick={() => onSelectProject(project)}
                        className="text-[#FFBC42] hover:text-[#FF3B1F] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>LIRE</span>
                        <Play className="w-2.5 h-2.5 fill-current" />
                      </button>
                      <span className="text-[#F4EFE6]/20">/</span>
                      <a
                        href={
                          project.isShort
                            ? `https://www.youtube.com/shorts/${project.youtubeId}`
                            : `https://www.youtube.com/watch?v=${project.youtubeId}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#73D2DE]/80 hover:text-[#73D2DE] inline-flex items-center gap-0.5 transition-colors"
                      >
                        <span>YT</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* VIEW 2: DIRECTOR'S HOVER-PREVIEW INDEX ROSTER */
          <div
            className="relative border-t border-[#F4EFE6]/18"
            onMouseMove={(e) => setPointer({ x: e.clientX, y: e.clientY })}
            onMouseLeave={() => setHoveredRow(null)}
          >
            {filteredProjects.map((project, index) => {
              const accent = TAG_COLORS[project.tag] || '#FF3B1F';
              return (
                <button
                  key={`idx-${project.id}`}
                  type="button"
                  data-cursor="play"
                  onMouseEnter={() => setHoveredRow(project)}
                  onClick={() => onSelectProject(project)}
                  className="w-full text-left py-7 sm:py-9 px-3 sm:px-6 border-b border-[#F4EFE6]/14 hover:bg-[#8F2D56]/18 transition-colors grid grid-cols-1 md:grid-cols-12 gap-4 items-center group cursor-pointer"
                >
                  <div className="md:col-span-2 flex items-center gap-3 font-mono text-xs text-[#F4EFE6]/50">
                    <span className="font-bold" style={{ color: accent === '#8F2D56' ? '#FFBC42' : accent }}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{project.code}</span>
                  </div>

                  <div className="md:col-span-6">
                    <h3 className="font-serif italic text-3xl sm:text-5xl text-[#F4EFE6] group-hover:text-[#FFBC42] group-hover:translate-x-2 transition-all duration-300 leading-tight">
                      {project.shortTitle}
                    </h3>
                    <p className="text-xs text-[#F4EFE6]/60 font-light mt-1 line-clamp-1">
                      {project.category} — {project.role}
                    </p>
                  </div>

                  <div className="md:col-span-2 flex items-center gap-1.5 font-mono text-[10px] uppercase">
                    {project.tools.map((t) => (
                      <span
                        key={t}
                        className={`px-2 py-0.5 border font-bold ${
                          t === 'After Effects'
                            ? 'border-[#8F2D56] bg-[#8F2D56]/35 text-[#FFBC42]'
                            : 'border-[#218380] bg-[#218380]/25 text-[#73D2DE]'
                        }`}
                      >
                        {t === 'After Effects' ? 'AE' : 'PR'}
                      </span>
                    ))}
                    <span className="text-[#73D2DE] ml-1">{project.isShort ? '9:16' : '16:9'}</span>
                  </div>

                  <div className="md:col-span-2 md:text-right font-mono text-xs uppercase tracking-[0.18em] text-[#F4EFE6]/70 group-hover:text-[#FFBC42] inline-flex md:justify-end items-center gap-2">
                    <span>PROJECTION</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FF3B1F]" />
                  </div>
                </button>
              );
            })}

            {hoveredRow && (
              <div
                aria-hidden="true"
                className="hidden lg:block fixed z-50 pointer-events-none w-80 border-2 border-[#FFBC42] bg-[#080709] shadow-[0_25px_70px_rgba(0,0,0,0.9)] overflow-hidden transition-opacity duration-200"
                style={{
                  left: `${Math.min(pointer.x + 28, window.innerWidth - 360)}px`,
                  top: `${Math.max(96, Math.min(pointer.y - 110, window.innerHeight - 230))}px`,
                  transform: 'rotate(-2deg)',
                }}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={hoveredRow.thumbnail}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#F4EFE6]">
                    <span className="text-[#73D2DE]">{hoveredRow.code} • {hoveredRow.fps}</span>
                    <span className="text-[#FF3B1F] font-bold">PLAY ▸</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Full Catalogue YouTube Strip */}
        <div className="mt-14 p-6 sm:p-8 border border-[#218380]/55 bg-[#218380]/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left reveal-init">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#73D2DE] font-bold block mb-1">
              PLAYLIST INTÉGRALE
            </span>
            <h4 className="font-serif italic text-3xl text-[#F4EFE6]">
              Explorer toutes mes réalisations sur YouTube
            </h4>
          </div>
          <a
            href={PROFILE.youtubePlaylistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#FFBC42] hover:bg-[#FF3B1F] text-[#080709] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors shrink-0"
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
