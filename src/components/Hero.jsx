import React, { useState } from 'react';
import {
  Play,
  Download,
  GraduationCap,
  Calendar,
  MapPin,
  FileCheck,
  ChevronDown,
  ArrowUpRight,
  Eye,
} from 'lucide-react';
import { PROFILE, PROJECTS_DATA } from '../data/portfolioData';

const Hero = ({ onOpenShowreel, onOpenCv }) => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setMousePos({ x, y });
  };

  const parallaxX = (mousePos.x - 0.5) * -28;
  const parallaxY = (mousePos.y - 0.5) * -28;

  const row1 = PROJECTS_DATA;
  const row2 = [
    PROJECTS_DATA[3],
    PROJECTS_DATA[0],
    PROJECTS_DATA[5],
    PROJECTS_DATA[1],
    PROJECTS_DATA[4],
    PROJECTS_DATA[2],
  ];

  const keyFacts = [
    { icon: GraduationCap, label: "Paris'Com Sup", highlight: true },
    { icon: Calendar, label: '2j École / 3j Entreprise', highlight: true },
    { icon: MapPin, label: 'Île-de-France (78 / Paris)' },
    { icon: FileCheck, label: 'Apprentissage / Pro' },
  ];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-[#0B0C0E] pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      {/* Dynamic Dual-Track Projects Marquee Background with Cursor Parallax */}
      <div
        className="absolute inset-[-60px] sm:inset-[-100px] pointer-events-none overflow-hidden transition-transform duration-300 ease-out will-change-transform z-0 flex flex-col justify-center gap-6 sm:gap-8 opacity-75"
        style={{
          transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0) scale(1.04) rotate(-1.5deg)`,
        }}
      >
        {/* Track 1: Scrolling Left */}
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee-left flex gap-5 sm:gap-6 shrink-0 items-center">
            {[...row1, ...row1, ...row1].map((p, idx) => (
              <div
                key={`row1-${idx}`}
                className="w-72 sm:w-80 md:w-96 aspect-video rounded-2xl overflow-hidden border border-white/15 bg-[#121419] shadow-2xl relative shrink-0"
              >
                <img
                  src={p.thumbnail}
                  alt={p.shortTitle}
                  className="w-full h-full object-cover brightness-95 contrast-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E03A3A]" />
                  <span className="font-semibold">{p.code}</span>
                  <span className="text-white/35">•</span>
                  <span className="text-white/75">{p.timecode}</span>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white/90">
                  <span className="font-serif italic text-sm sm:text-base text-white truncate max-w-[68%] drop-shadow-md">
                    {p.shortTitle}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#E03A3A]/30 border border-[#E03A3A]/40 text-white font-mono">
                    {p.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Track 2: Scrolling Right */}
        <div className="relative flex overflow-hidden">
          <div className="animate-marquee-right flex gap-5 sm:gap-6 shrink-0 items-center">
            {[...row2, ...row2, ...row2].map((p, idx) => (
              <div
                key={`row2-${idx}`}
                className="w-72 sm:w-80 md:w-96 aspect-video rounded-2xl overflow-hidden border border-white/15 bg-[#121419] shadow-2xl relative shrink-0"
              >
                <img
                  src={p.thumbnail}
                  alt={p.shortTitle}
                  className="w-full h-full object-cover brightness-95 contrast-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E03A3A]" />
                  <span className="font-semibold">{p.code}</span>
                  <span className="text-white/35">•</span>
                  <span className="text-white/75">{p.timecode}</span>
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white/90">
                  <span className="font-serif italic text-sm sm:text-base text-white truncate max-w-[68%] drop-shadow-md">
                    {p.shortTitle}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/15 border border-white/15 text-white/90 font-mono">
                    {p.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cinema Vignette & Smooth Edge Blends */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,12,14,0.42)_0%,rgba(11,12,14,0.88)_100%)] pointer-events-none z-[1]" />
      <div className="absolute top-0 left-0 right-0 h-28 sm:h-36 bg-gradient-to-b from-[#0B0C0E] to-transparent pointer-events-none z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-32 sm:h-40 bg-gradient-to-t from-[#0B0C0E] to-transparent pointer-events-none z-[1]" />

      {/* Subtle Interactive Projector Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none z-[2] transition-opacity duration-300"
        style={{
          background: `radial-gradient(680px circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(224, 58, 58, 0.14), rgba(255, 255, 255, 0.02) 32%, transparent 65%)`,
        }}
      />

      {/* Central Cinema Editorial Stage */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 my-auto relative z-10">
        <div className="relative rounded-3xl bg-[#0B0C0E]/86 backdrop-blur-2xl border border-white/12 shadow-[0_32px_90px_rgba(0,0,0,0.92)] px-6 sm:px-12 py-9 sm:py-12 text-center overflow-hidden">
          {/* Specular Top Edge Highlight */}
          <div className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

          {/* Top Alternance Status Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/12 text-[11px] sm:text-xs text-white/90 mb-7 shadow-xl">
            <span className="inline-flex items-center gap-1.5 bg-[#E03A3A] text-white font-bold text-[10px] uppercase py-1 px-3 rounded-full tracking-[0.14em] shadow-[0_0_18px_rgba(224,58,58,0.45)]">
              ALTERNANCE 2026
            </span>
            <span className="font-light tracking-wide text-white/85 pr-1">
              BTS Audiovisuel Montage &amp; Post-prod • Paris&apos;Com Sup
            </span>
          </div>

          {/* Main Display Title */}
          <div className="mb-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.34em] text-[#FF5555] font-semibold mb-3">
              {PROFILE.fullName} • {PROFILE.age}
            </p>
            <h1 className="font-serif italic font-normal text-4xl sm:text-6xl lg:text-[4.25rem] tracking-tight text-white leading-[1.08]">
              Monteur Vidéo &amp; Post-Production
              <br />
              <span className="neon-steady mt-1">
                À la Recherche d&apos;une Alternance
              </span>
            </h1>
          </div>

          {/* Concise Recruiter Value Pitch */}
          <p className="max-w-2xl mx-auto text-sm sm:text-[15px] text-white/75 font-light leading-relaxed mb-8">
            Spécialisé sur <strong className="text-white font-medium">Adobe After Effects</strong>{' '}
            et <strong className="text-white font-medium">Premiere Pro</strong>, avec une expérience
            concrète en auto-entreprise et une rigueur issue de la Licence Maths &amp; Informatique.
            Prêt à intégrer votre équipe <strong className="text-white font-medium">3 jours par semaine</strong>{' '}
            pour produire des vidéos rythmées, habillées et immédiatement exploitables.
          </p>

          {/* Clean Studio Key Facts Strip (Lucide Icons, Zero Emojis) */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-9">
            {keyFacts.map(({ icon: Icon, label, highlight }) => (
              <span
                key={label}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono border ${
                  highlight
                    ? 'bg-[#E03A3A]/10 border-[#E03A3A]/35 text-white font-medium'
                    : 'bg-white/[0.04] border-white/10 text-white/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${highlight ? 'text-[#FF5555]' : 'text-white/55'}`} />
                <span>{label}</span>
              </span>
            ))}
          </div>

          {/* Primary Recruiter CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            {/* Primary CTA: Launch Showreel 2026 Lightbox */}
            <button
              type="button"
              onClick={onOpenShowreel}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#E03A3A] hover:bg-[#c92a2a] text-white pl-3 pr-7 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-300 hover:scale-[1.03] shadow-[0_0_32px_rgba(224,58,58,0.45)] group cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-white text-[#0B0C0E] flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              <span>Regarder le Showreel 2026</span>
            </button>

            {/* Secondary CTA: View / Download CV */}
            <div className="w-full sm:w-auto flex items-center gap-2">
              <a
                href={PROFILE.cvUrl}
                download="CV_Antony_Raimbault.pdf"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-white text-[#0B0C0E] hover:bg-white/90 px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.13em] font-bold transition-all duration-300 hover:scale-[1.03] shadow-lg"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CV (PDF)</span>
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center justify-center gap-1.5 bg-white/[0.06] hover:bg-white/15 border border-white/15 text-white/85 hover:text-white px-4 py-3.5 rounded-full text-xs uppercase tracking-wider font-medium transition-all cursor-pointer"
                title="Prévisualiser le CV sur cette page"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Aperçu</span>
              </button>
            </div>

            {/* Tertiary CTA: Contact */}
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-white/75 hover:text-white px-5 py-3.5 rounded-full text-xs uppercase tracking-[0.14em] font-medium transition-colors hover:bg-white/5"
            >
              <span>Me Contacter</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Discreet Scroll Cue */}
      <a
        href="#projects"
        className="relative z-10 mt-8 inline-flex flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.26em] text-white/45 hover:text-white/85 transition-colors group"
      >
        <span>Explorer les réalisations</span>
        <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
      </a>
    </section>
  );
};

export default Hero;
