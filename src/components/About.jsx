import React from 'react';
import {
  GraduationCap,
  Film,
  Calendar,
  FileCheck,
  MapPin,
  Zap,
  Download,
  Eye,
  ArrowUpRight,
} from 'lucide-react';
import {
  PROFILE,
  RECRUITER_PILLARS,
  ALTERNANCE_INFO,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
} from '../data/portfolioData';

const ICON_MAP = {
  GraduationCap,
  Film,
  Calendar,
  FileCheck,
  MapPin,
  Zap,
};

const WEEK_DAYS = [
  { day: 'LUN', type: 'school', label: "Paris'Com" },
  { day: 'MAR', type: 'school', label: "Paris'Com" },
  { day: 'MER', type: 'company', label: 'Entreprise' },
  { day: 'JEU', type: 'company', label: 'Entreprise' },
  { day: 'VEN', type: 'company', label: 'Entreprise' },
];

const About = ({ onOpenCv }) => {
  return (
    <section
      id="about"
      className="paper-grain text-[#0C0A0D] relative overflow-hidden"
    >
      {/* Top 5-Color SMPTE Calibration Divider */}
      <div className="w-full h-2 palette-bar" aria-hidden="true" />

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-24 sm:py-32 relative z-10">
        {/* Magazine Editorial Masthead */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-10 border-b border-[#0C0A0D]/20 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#0C0A0D]/70 reveal-init">
          <span className="text-[#8F2D56] font-bold">03 // DOSSIER DE CANDIDATURE</span>
          <span className="text-[#218380] font-semibold">PARIS&apos;COM SUP — BTS AUDIOVISUEL</span>
          <span className="bg-[#FFBC42] text-[#0C0A0D] px-2 py-0.5 font-bold">ÉDITION 2026</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 reveal-init">
          <div className="lg:col-span-8">
            <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,5.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-[#0C0A0D]">
              POURQUOI{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#8F2D56]">
                recruter
              </span>{' '}
              ANTONY ?
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-[#0C0A0D]/80 font-normal leading-relaxed border-l-4 border-[#218380] pl-4">
              Un profil hybride rare : créativité de monteur &amp; motion designer, autonomie déjà
              éprouvée en auto-entreprise et rigueur logique issue des Maths &amp; Informatique.
            </p>
          </div>
        </div>

        {/* 4 Recruiter Value Pillars — Color-Coded Swiss Print Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#0C0A0D]/20 mb-20 reveal-init">
          {RECRUITER_PILLARS.map((pillar) => {
            const isGold = pillar.accent === '#FFBC42';
            return (
              <div
                key={pillar.number}
                className="p-6 sm:p-7 border-r border-b border-[#0C0A0D]/20 bg-[#F4EFE6] hover:bg-[#ECE4D6] transition-colors flex flex-col justify-between relative"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: pillar.accent }}
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-baseline justify-between mb-6 pt-1">
                    <span
                      className="font-display font-extrabold text-4xl leading-none"
                      style={{ color: isGold ? '#0C0A0D' : pillar.accent }}
                    >
                      {pillar.number}
                    </span>
                    <span
                      className="font-mono text-[9.5px] uppercase tracking-[0.18em] px-2 py-0.5 font-bold"
                      style={{
                        backgroundColor: pillar.accent,
                        color: isGold ? '#0C0A0D' : '#F4EFE6',
                      }}
                    >
                      ATOUT
                    </span>
                  </div>
                  <h3 className="font-serif italic text-3xl text-[#0C0A0D] leading-tight mb-1.5">
                    {pillar.title}
                  </h3>
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.14em] font-bold mb-3"
                    style={{ color: isGold ? '#8F2D56' : pillar.accent }}
                  >
                    {pillar.subtitle}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#0C0A0D]/78 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Editorial Feature Spread: Archival Portrait + Alternance Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-24">
          {/* Left 5 Cols: Archival Print Portrait with Vintage Berry Shadow */}
          <div className="lg:col-span-5 reveal-init">
            <div className="border-2 border-[#0C0A0D] bg-[#FAF7F1] p-3 sm:p-4 shadow-[10px_10px_0px_#8F2D56]">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#0C0A0D]/65 pb-2.5 mb-2.5 border-b border-[#0C0A0D]/15">
                <span>TIRAGE 18A // PORTRAIT</span>
                <span className="text-[#218380] font-bold">IDF • 78 / PARIS</span>
              </div>

              <div className="relative aspect-[3/4] overflow-hidden bg-[#151217]">
                <img
                  src={PROFILE.photoUrl}
                  alt="Antony Raimbault — Monteur Vidéo & Motion Designer"
                  className="w-full h-full object-cover object-[center_18%] hover:scale-103 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-[#218380] text-[#F4EFE6] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                  ALTERNANCE 2026–2028
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-extrabold text-base uppercase tracking-tight text-[#0C0A0D]">
                    {PROFILE.fullName}
                  </h3>
                  <p className="font-mono text-[10.5px] text-[#8F2D56] font-semibold uppercase tracking-wider">
                    {PROFILE.age} • {PROFILE.role}
                  </p>
                </div>
                <button
                  type="button"
                  data-cursor="CV"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-1.5 bg-[#0C0A0D] hover:bg-[#FF3B1F] text-[#F4EFE6] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>CV PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Editorial Story + Visual 2j/3j Stamp + Alternance Table */}
          <div className="lg:col-span-7 reveal-init" style={{ transitionDelay: '100ms' }}>
            <blockquote className="font-serif italic text-3xl sm:text-4xl text-[#0C0A0D] leading-[1.15] pb-6 mb-6 border-b border-[#0C0A0D]/20">
              « Transformer des rushs bruts en un récit qui capte l&apos;attention dès la première
              seconde — avec la méthode d&apos;un studio et l&apos;énergie d&apos;un passionné. »
            </blockquote>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#0C0A0D]/80 leading-relaxed mb-8">
              <p>
                Étudiant à <strong className="text-[#0C0A0D] font-bold">Paris&apos;Com Sup</strong>{' '}
                en <strong className="text-[#0C0A0D] font-bold">BTS Audiovisuel (Montage &amp; Post-production)</strong>,
                je recherche une entreprise en Île-de-France sur un rythme de{' '}
                <strong className="text-[#8F2D56] font-bold">2 jours d&apos;école et 3 jours en entreprise</strong>.
              </p>
              <p>
                En activité d&apos;<strong className="text-[#0C0A0D] font-bold">auto-entrepreneur depuis 2025</strong>,
                je livre des montages longs (podcasts média, YouTube), des formats courts 9:16 et
                des animations 100 % motion design sous{' '}
                <strong className="text-[#0C0A0D] font-bold">Adobe After Effects</strong> et{' '}
                <strong className="text-[#0C0A0D] font-bold">Premiere Pro</strong>. Mon année de{' '}
                <strong className="text-[#0C0A0D] font-bold">Licence Maths &amp; Informatique</strong>{' '}
                complète ce profil créatif par une organisation sans faille.
              </p>
            </div>

            {/* Graphic 5-Day Rhythm Stamp (Teal School / Scarlet Company / Gold Highlight) */}
            <div className="border-2 border-[#0C0A0D] bg-[#FAF7F1] p-5 sm:p-6 mb-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] font-bold text-[#0C0A0D]">
                  RYTHME D&apos;ALTERNANCE HEBDOMADAIRE
                </span>
                <span className="bg-[#FFBC42] border border-[#0C0A0D] text-[#0C0A0D] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                  60% EN ENTREPRISE
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {WEEK_DAYS.map((item) => {
                  const isCompany = item.type === 'company';
                  return (
                    <div
                      key={item.day}
                      className={`p-2.5 sm:p-3 text-center border ${
                        isCompany
                          ? 'bg-[#FF3B1F] border-[#0C0A0D] text-[#FAF7F1]'
                          : 'bg-[#218380]/15 border-[#218380] text-[#0C0A0D]'
                      }`}
                    >
                      <span className="block font-display font-extrabold text-sm sm:text-base">
                        {item.day}
                      </span>
                      <span
                        className={`block font-mono text-[9px] uppercase tracking-wider mt-0.5 truncate ${
                          isCompany ? 'text-[#FAF7F1] font-semibold' : 'text-[#218380] font-bold'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Swiss Editorial Specification Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#0C0A0D]/20 mb-8">
              {ALTERNANCE_INFO.map((info) => {
                const Icon = ICON_MAP[info.iconName] || FileCheck;
                return (
                  <div
                    key={info.label}
                    className={`p-4 border-r border-b border-[#0C0A0D]/20 ${
                      info.highlight ? 'bg-[#73D2DE]/20' : ''
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0C0A0D]/60 mb-1">
                      <Icon className={`w-3.5 h-3.5 ${info.highlight ? 'text-[#218380]' : 'text-[#8F2D56]'}`} />
                      <span>{info.label}</span>
                    </div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#0C0A0D]">
                      {info.value}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.cvUrl}
                download="CV_Antony_Raimbault.pdf"
                className="inline-flex items-center gap-2 bg-[#0C0A0D] hover:bg-[#FF3B1F] text-[#F4EFE6] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger mon CV (PDF)</span>
              </a>

              <button
                type="button"
                data-cursor="CV"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 border-2 border-[#218380] text-[#218380] hover:bg-[#218380] hover:text-[#F4EFE6] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Aperçu</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[#8F2D56] hover:text-[#FF3B1F] px-3 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Proposer un entretien</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* PARCOURS SCOLAIRE & EXPÉRIENCES */}
        <div id="parcours" className="pt-16 border-t-2 border-[#0C0A0D]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-init">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#218380] font-bold block mb-2">
                CURRICULUM SYNTHÉTIQUE
              </span>
              <h3 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-[#0C0A0D] tracking-[-0.03em]">
                Parcours{' '}
                <span className="font-serif italic font-normal lowercase tracking-normal text-[#8F2D56]">
                  &amp; Terrain
                </span>
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0C0A0D]/60">
              2021 — 2026 • ÎLE-DE-FRANCE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Formation Column */}
            <div className="reveal-init">
              <div className="flex items-center justify-between pb-3 mb-6 border-b-2 border-[#8F2D56]">
                <h4 className="font-display font-extrabold uppercase text-lg tracking-wider text-[#8F2D56]">
                  01 / Formations
                </h4>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0C0A0D]/55">
                  DIPLÔMES
                </span>
              </div>

              <div className="divide-y divide-[#0C0A0D]/18">
                {EDUCATION_DATA.map((item) => (
                  <div key={item.title} className="py-5 first:pt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#FF3B1F]">
                        {item.period}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] px-2 py-0.5 bg-[#8F2D56] text-[#F4EFE6]">
                        {item.status}
                      </span>
                    </div>
                    <h5 className="font-serif italic text-2xl text-[#0C0A0D] leading-snug">
                      {item.title}
                    </h5>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#218380] font-bold mt-0.5 mb-2">
                      {item.institution}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#0C0A0D]/78 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experiences Column */}
            <div className="reveal-init" style={{ transitionDelay: '100ms' }}>
              <div className="flex items-center justify-between pb-3 mb-6 border-b-2 border-[#218380]">
                <h4 className="font-display font-extrabold uppercase text-lg tracking-wider text-[#218380]">
                  02 / Expériences
                </h4>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0C0A0D]/55">
                  POST-PROD &amp; TERRAIN
                </span>
              </div>

              <div className="divide-y divide-[#0C0A0D]/18">
                {EXPERIENCE_DATA.map((item) => (
                  <div key={item.role} className="py-5 first:pt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#FF3B1F]">
                        {item.period}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] px-2 py-0.5 bg-[#218380] text-[#F4EFE6]">
                        {item.tag}
                      </span>
                    </div>
                    <h5 className="font-serif italic text-2xl text-[#0C0A0D] leading-snug">
                      {item.role}
                    </h5>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#8F2D56] font-bold mt-0.5 mb-2">
                      {item.company}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#0C0A0D]/78 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 5-Color SMPTE Calibration Divider */}
      <div className="w-full h-2 palette-bar" aria-hidden="true" />
    </section>
  );
};

export default About;
