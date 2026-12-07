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
      className="paper-grain text-[#0A0908] py-24 sm:py-32 relative overflow-hidden border-y-2 border-[#0A0908]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Magazine Editorial Masthead */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-10 border-b border-[#0A0908]/20 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#0A0908]/65 reveal-init">
          <span className="text-[#FF3B1F] font-bold">03 // DOSSIER DE CANDIDATURE</span>
          <span>PARIS&apos;COM SUP — BTS AUDIOVISUEL</span>
          <span>ÉDITION 2026</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 reveal-init">
          <div className="lg:col-span-8">
            <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,5.5vw,4.5rem)] leading-[0.9] tracking-[-0.04em] text-[#0A0908]">
              POURQUOI{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#FF3B1F]">
                recruter
              </span>{' '}
              ANTONY ?
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-[#0A0908]/75 font-normal leading-relaxed border-l-2 border-[#FF3B1F] pl-4">
              Un profil hybride rare : créativité de monteur &amp; motion designer, autonomie déjà
              éprouvée en auto-entreprise et rigueur logique issue des Maths &amp; Informatique.
            </p>
          </div>
        </div>

        {/* 4 Recruiter Value Pillars — Swiss Print Grid (Zero Rounded Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#0A0908]/20 mb-20 reveal-init">
          {RECRUITER_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="p-6 sm:p-7 border-r border-b border-[#0A0908]/20 bg-[#F2ECE1] hover:bg-[#EAE1D3] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between mb-6">
                  <span className="font-display font-extrabold text-4xl text-[#FF3B1F] leading-none">
                    {pillar.number}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#0A0908]/45">
                    ATOUT
                  </span>
                </div>
                <h3 className="font-serif italic text-3xl text-[#0A0908] leading-tight mb-1.5">
                  {pillar.title}
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#FF3B1F] font-bold mb-3">
                  {pillar.subtitle}
                </p>
                <p className="text-xs sm:text-[13px] text-[#0A0908]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Feature Spread: Archival Portrait + Alternance Blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-24">
          {/* Left 5 Cols: Archival Print Portrait */}
          <div className="lg:col-span-5 reveal-init">
            <div className="border border-[#0A0908] bg-[#FAF6EE] p-3 sm:p-4 shadow-[10px_10px_0px_#0A0908]">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#0A0908]/60 pb-2.5 mb-2.5 border-b border-[#0A0908]/15">
                <span>TIRAGE 18A // PORTRAIT</span>
                <span className="text-[#FF3B1F] font-bold">IDF • 78 / PARIS</span>
              </div>

              <div className="relative aspect-[3/4] overflow-hidden bg-[#151412]">
                <img
                  src={PROFILE.photoUrl}
                  alt="Antony Raimbault — Monteur Vidéo & Motion Designer"
                  className="w-full h-full object-cover object-[center_18%] hover:scale-103 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-[#0A0908] text-[#F2ECE1] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                  ALTERNANCE 2026–2028
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-extrabold text-base uppercase tracking-tight text-[#0A0908]">
                    {PROFILE.fullName}
                  </h3>
                  <p className="font-mono text-[10.5px] text-[#0A0908]/60 uppercase tracking-wider">
                    {PROFILE.age} • {PROFILE.role}
                  </p>
                </div>
                <button
                  type="button"
                  data-cursor="CV"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-1.5 bg-[#0A0908] hover:bg-[#FF3B1F] text-[#F2ECE1] px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>CV PDF</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Editorial Story + Visual 2j/3j Stamp + Alternance Table */}
          <div className="lg:col-span-7 reveal-init" style={{ transitionDelay: '100ms' }}>
            {/* Pull Quote */}
            <blockquote className="font-serif italic text-3xl sm:text-4xl text-[#0A0908] leading-[1.15] pb-6 mb-6 border-b border-[#0A0908]/20">
              « Transformer des rushs bruts en un récit qui capte l&apos;attention dès la première
              seconde — avec la méthode d&apos;un studio et l&apos;énergie d&apos;un passionné. »
            </blockquote>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#0A0908]/80 leading-relaxed mb-8">
              <p>
                Étudiant à <strong className="text-[#0A0908] font-bold">Paris&apos;Com Sup</strong>{' '}
                en <strong className="text-[#0A0908] font-bold">BTS Audiovisuel (Montage &amp; Post-production)</strong>,
                je recherche une entreprise en Île-de-France sur un rythme de{' '}
                <strong className="text-[#0A0908] font-bold">2 jours d&apos;école et 3 jours en entreprise</strong>.
              </p>
              <p>
                En activité d&apos;<strong className="text-[#0A0908] font-bold">auto-entrepreneur depuis 2025</strong>,
                je livre des montages longs (podcasts média, YouTube), des formats courts 9:16 et
                des animations 100 % motion design sous{' '}
                <strong className="text-[#0A0908] font-bold">Adobe After Effects</strong> et{' '}
                <strong className="text-[#0A0908] font-bold">Premiere Pro</strong>. Mon année de{' '}
                <strong className="text-[#0A0908] font-bold">Licence Maths &amp; Informatique</strong>{' '}
                complète ce profil créatif par une organisation sans faille.
              </p>
            </div>

            {/* Graphic 5-Day Rhythm Stamp */}
            <div className="border border-[#0A0908] bg-[#FAF6EE] p-5 sm:p-6 mb-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] font-bold text-[#0A0908]">
                  RYTHME D&apos;ALTERNANCE HEBDOMADAIRE
                </span>
                <span className="bg-[#FF3B1F] text-[#FAF6EE] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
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
                          ? 'bg-[#FF3B1F] border-[#0A0908] text-[#FAF6EE]'
                          : 'bg-transparent border-[#0A0908]/30 text-[#0A0908]'
                      }`}
                    >
                      <span className="block font-display font-extrabold text-sm sm:text-base">
                        {item.day}
                      </span>
                      <span
                        className={`block font-mono text-[9px] uppercase tracking-wider mt-0.5 truncate ${
                          isCompany ? 'text-[#FAF6EE]/95 font-semibold' : 'text-[#0A0908]/55'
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
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#0A0908]/20 mb-8">
              {ALTERNANCE_INFO.map((info) => {
                const Icon = ICON_MAP[info.iconName] || FileCheck;
                return (
                  <div
                    key={info.label}
                    className={`p-4 border-r border-b border-[#0A0908]/20 ${
                      info.highlight ? 'bg-[#0A0908]/[0.04]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0A0908]/55 mb-1">
                      <Icon className={`w-3.5 h-3.5 ${info.highlight ? 'text-[#FF3B1F]' : 'text-[#0A0908]/60'}`} />
                      <span>{info.label}</span>
                    </div>
                    <div className="text-xs sm:text-[13px] font-bold text-[#0A0908]">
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
                className="inline-flex items-center gap-2 bg-[#0A0908] hover:bg-[#FF3B1F] text-[#F2ECE1] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger mon CV (PDF)</span>
              </a>

              <button
                type="button"
                data-cursor="CV"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 border border-[#0A0908] hover:bg-[#0A0908] hover:text-[#F2ECE1] text-[#0A0908] px-5 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Aperçu</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[#0A0908] hover:text-[#FF3B1F] px-3 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Proposer un entretien</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* PARCOURS SCOLAIRE & EXPÉRIENCES — SWISS EDITORIAL INDEX */}
        <div id="parcours" className="pt-16 border-t-2 border-[#0A0908]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 reveal-init">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF3B1F] font-bold block mb-2">
                CURRICULUM SYNTHÉTIQUE
              </span>
              <h3 className="font-display font-extrabold uppercase text-3xl sm:text-5xl text-[#0A0908] tracking-[-0.03em]">
                Parcours{' '}
                <span className="font-serif italic font-normal lowercase tracking-normal text-[#FF3B1F]">
                  &amp; Terrain
                </span>
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0908]/55">
              2021 — 2026 • ÎLE-DE-FRANCE
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Formation Column */}
            <div className="reveal-init">
              <div className="flex items-center justify-between pb-3 mb-6 border-b-2 border-[#0A0908]">
                <h4 className="font-display font-extrabold uppercase text-lg tracking-wider text-[#0A0908]">
                  01 / Formations
                </h4>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0A0908]/55">
                  DIPLÔMES
                </span>
              </div>

              <div className="divide-y divide-[#0A0908]/18">
                {EDUCATION_DATA.map((item) => (
                  <div key={item.title} className="py-5 first:pt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#FF3B1F]">
                        {item.period}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] px-2 py-0.5 border border-[#0A0908]/25 text-[#0A0908]/70">
                        {item.status}
                      </span>
                    </div>
                    <h5 className="font-serif italic text-2xl text-[#0A0908] leading-snug">
                      {item.title}
                    </h5>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#0A0908]/60 font-semibold mt-0.5 mb-2">
                      {item.institution}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#0A0908]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experiences Column */}
            <div className="reveal-init" style={{ transitionDelay: '100ms' }}>
              <div className="flex items-center justify-between pb-3 mb-6 border-b-2 border-[#0A0908]">
                <h4 className="font-display font-extrabold uppercase text-lg tracking-wider text-[#0A0908]">
                  02 / Expériences
                </h4>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0A0908]/55">
                  POST-PROD &amp; TERRAIN
                </span>
              </div>

              <div className="divide-y divide-[#0A0908]/18">
                {EXPERIENCE_DATA.map((item) => (
                  <div key={item.role} className="py-5 first:pt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#FF3B1F]">
                        {item.period}
                      </span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] px-2 py-0.5 bg-[#0A0908] text-[#F2ECE1]">
                        {item.tag}
                      </span>
                    </div>
                    <h5 className="font-serif italic text-2xl text-[#0A0908] leading-snug">
                      {item.role}
                    </h5>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#0A0908]/60 font-semibold mt-0.5 mb-2">
                      {item.company}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#0A0908]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
