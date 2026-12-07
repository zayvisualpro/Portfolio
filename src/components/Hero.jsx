import React, { useState } from 'react';
import { Play, Download, Eye, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE, PROJECTS_DATA } from '../data/portfolioData';

const Hero = ({ onOpenShowreel, onOpenCv }) => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  const parallaxX = (mousePos.x - 0.5) * -22;
  const parallaxY = (mousePos.y - 0.5) * -22;

  const row1 = PROJECTS_DATA;
  const row2 = [
    PROJECTS_DATA[3],
    PROJECTS_DATA[0],
    PROJECTS_DATA[5],
    PROJECTS_DATA[1],
    PROJECTS_DATA[4],
    PROJECTS_DATA[2],
  ];

  const showreel = PROJECTS_DATA[0];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-[#080709] pt-24 sm:pt-32"
    >
      {/* Background 35mm Contact-Sheet Filmstrip Marquee */}
      <div
        className="absolute inset-[-70px] sm:inset-[-110px] pointer-events-none overflow-hidden transition-transform duration-300 ease-out will-change-transform z-0 flex flex-col justify-center gap-6 opacity-34"
        style={{
          transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0) scale(1.04) rotate(-2deg)`,
        }}
      >
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee-left flex gap-5 shrink-0 items-center">
            {[...row1, ...row1, ...row1].map((p, idx) => (
              <div
                key={`h1-${idx}`}
                className="w-72 sm:w-96 aspect-video overflow-hidden border border-[#F4EFE6]/15 bg-[#100D11] relative shrink-0"
              >
                <img
                  src={p.thumbnail}
                  alt={p.shortTitle}
                  className="w-full h-full object-cover saturate-80 contrast-110"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/90 via-transparent to-[#080709]/30" />
                <div className="absolute top-2 left-2.5 font-mono text-[9px] tracking-[0.18em] text-[#73D2DE]/85 uppercase">
                  {p.code} // {p.timecode}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex overflow-hidden">
          <div className="animate-marquee-right flex gap-5 shrink-0 items-center">
            {[...row2, ...row2, ...row2].map((p, idx) => (
              <div
                key={`h2-${idx}`}
                className="w-72 sm:w-96 aspect-video overflow-hidden border border-[#F4EFE6]/15 bg-[#100D11] relative shrink-0"
              >
                <img
                  src={p.thumbnail}
                  alt={p.shortTitle}
                  className="w-full h-full object-cover saturate-80 contrast-110"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/90 via-transparent to-[#080709]/30" />
                <div className="absolute top-2 left-2.5 font-mono text-[9px] tracking-[0.18em] text-[#FFBC42]/85 uppercase">
                  {p.code} // {p.fps}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Multi-Tone Cinema Darkroom Lighting (Vintage Berry + Teal + Scarlet Fire) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,7,9,0.58)_0%,rgba(8,7,9,0.95)_88%)] pointer-events-none z-[1]" />
      <div
        className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full blur-[150px] pointer-events-none z-[1] opacity-30"
        style={{ background: '#8F2D56' }}
      />
      <div
        className="absolute -bottom-24 -right-24 w-[520px] h-[520px] rounded-full blur-[150px] pointer-events-none z-[1] opacity-25"
        style={{ background: '#218380' }}
      />
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background: `radial-gradient(640px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(255, 59, 31, 0.16), rgba(255, 188, 66, 0.05) 35%, transparent 65%)`,
        }}
      />

      {/* Main Editorial Poster Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-between py-6 sm:py-10">
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#F4EFE6]/15 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 bg-[#FF3B1F]" />
            <span className="text-[#F4EFE6] font-semibold">
              {PROFILE.fullName} — {PROFILE.age}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="text-[#73D2DE]">PARIS&apos;COM SUP • BTS AUDIOVISUEL</span>
            <span className="hidden md:inline text-[#F4EFE6]/25">/</span>
            <span className="text-[#FFBC42] font-bold">ALTERNANCE 2J ÉCOLE • 3J ENTREPRISE</span>
          </div>
        </div>

        {/* MONUMENTAL FULL-BLEED DISPLAY TYPOGRAPHY */}
        <div className="my-auto py-8 sm:py-12">
          <div className="flex flex-wrap items-center gap-3 mb-5 sm:mb-6">
            <span className="px-2.5 py-1 bg-[#FF3B1F] text-[#080709] font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
              RECHERCHE D&apos;ALTERNANCE 2026
            </span>
            <span className="px-2.5 py-1 bg-[#8F2D56]/40 border border-[#8F2D56] text-[#FFBC42] font-mono text-[10px] font-semibold uppercase tracking-[0.2em]">
              ÎLE-DE-FRANCE • APPRENTISSAGE / PRO
            </span>
          </div>

          <h1 className="select-none">
            <span className="block font-display font-extrabold uppercase text-[clamp(2.15rem,8.5vw,8.2rem)] leading-[0.88] tracking-[-0.04em] text-[#F4EFE6]">
              MONTEUR{' '}
              <span className="text-stroke-frosted font-extrabold">VIDÉO</span>
            </span>
            <span className="block mt-1 sm:mt-2 leading-[0.92]">
              <span className="font-serif italic font-normal text-[clamp(2.5rem,9vw,8.6rem)] text-[#FF3B1F] mr-3 sm:mr-5">
                &amp; Motion
              </span>
              <span className="font-display font-extrabold uppercase text-[clamp(2rem,7.8vw,7.4rem)] tracking-[-0.04em] text-[#F4EFE6]">
                DESIGNER
              </span>
            </span>
          </h1>
        </div>

        {/* Asymmetric Architectural Bottom Deck */}
        <div className="pt-8 border-t border-[#F4EFE6]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left 7 Cols: Manifesto + Direct Recruiter Actions */}
          <div className="lg:col-span-7 space-y-6">
            <p className="max-w-2xl text-sm sm:text-base text-[#F4EFE6]/80 font-light leading-relaxed">
              Spécialisé sur <strong className="text-[#FFBC42] font-semibold">Adobe After Effects</strong>{' '}
              et <strong className="text-[#73D2DE] font-semibold">Premiere Pro</strong>, déjà
              opérationnel en auto-entreprise depuis 2025 et formé à la rigueur logique (Licence
              Maths &amp; Info). J&apos;apporte rythme, motion design et fiabilité à vos productions
              vidéo <strong className="text-[#F4EFE6] font-semibold">3 jours par semaine</strong>.
            </p>

            {/* Primary Studio CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-cursor="play"
                onClick={onOpenShowreel}
                className="inline-flex items-center gap-3 bg-[#FF3B1F] hover:bg-[#FFBC42] text-[#080709] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Lancer le Showreel 2026</span>
              </button>

              <a
                href={PROFILE.cvUrl}
                download="CV_Antony_Raimbault.pdf"
                className="inline-flex items-center gap-2 bg-[#FFBC42] hover:bg-[#73D2DE] text-[#080709] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger CV</span>
              </a>

              <button
                type="button"
                data-cursor="CV"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 border border-[#73D2DE]/50 hover:bg-[#218380]/30 hover:border-[#73D2DE] text-[#73D2DE] px-4 py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Aperçu</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[#F4EFE6]/75 hover:text-[#FFBC42] px-3 py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors"
              >
                <span>Recruter</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right 5 Cols: Rotating Circular Showreel Stamp + Mini Cinema Monitor */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end items-start sm:items-center gap-6">
            <button
              type="button"
              data-cursor="play"
              onClick={onOpenShowreel}
              className="group relative w-full sm:w-52 aspect-video overflow-hidden border border-[#FFBC42]/45 hover:border-[#FF3B1F] bg-[#100D11] text-left transition-colors cursor-pointer shrink-0"
              aria-label="Lancer la bande démo Showreel 2026"
            >
              <img
                src={showreel.thumbnail}
                alt={showreel.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080709]/90 via-[#080709]/25 to-transparent" />
              <div className="absolute top-2 left-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#73D2DE] font-bold">
                REEL_01 • 24 FPS
              </div>
              <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[10px] text-[#F4EFE6]">
                <span className="text-[#FFBC42] font-semibold">SHOWREEL 2026</span>
                <Play className="w-3 h-3 fill-current text-[#FF3B1F]" />
              </div>
            </button>

            {/* Rotating Circular Cinema Stamp */}
            <button
              type="button"
              data-cursor="play"
              onClick={onOpenShowreel}
              className="hidden sm:flex relative w-28 h-28 items-center justify-center group cursor-pointer shrink-0"
              aria-label="Regarder le Showreel 2026"
            >
              <svg
                viewBox="0 0 120 120"
                className="w-full h-full animate-spin-slow text-[#FFBC42] group-hover:text-[#73D2DE] transition-colors"
              >
                <defs>
                  <path
                    id="reelStampCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="9.2"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="2.4"
                  fontWeight="700"
                >
                  <textPath href="#reelStampCircle">
                    SHOWREEL 2026 • LANCER LE FILM • 24 FPS •
                  </textPath>
                </text>
              </svg>
              <span className="absolute w-12 h-12 rounded-full bg-[#FF3B1F] text-[#080709] flex items-center justify-center group-hover:scale-115 group-hover:bg-[#73D2DE] transition-all duration-300 shadow-[0_0_30px_rgba(255,59,31,0.5)]">
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 5-Color SMPTE Calibration Bar + 35mm Sprocket Strip */}
      <div className="relative z-10 w-full">
        <div className="w-full h-1 palette-bar" aria-hidden="true" />
        <div className="w-full border-b border-[#F4EFE6]/12 bg-[#0C0A0E] py-2.5 px-5 sm:px-8 flex items-center justify-between gap-4">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-[#73D2DE]/80 shrink-0">
            KODAK 5219 — 500T
          </span>
          <div className="flex-1 h-2.5 film-sprockets opacity-85" aria-hidden="true" />
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#FFBC42] hover:text-[#FF3B1F] transition-colors shrink-0 font-bold"
          >
            <span>VOIR LES PROJETS</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
