import React from 'react';
import {
  GraduationCap,
  Film,
  Calendar,
  FileCheck,
  MapPin,
  Zap,
  Briefcase,
  Download,
  Eye,
  ArrowUpRight,
  User,
} from 'lucide-react';
import {
  PROFILE,
  RECRUITER_PILLARS,
  ALTERNANCE_INFO,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
} from '../data/portfolioData';
import { handleSpotlightMove } from '../hooks/useScrollReveal';

const ICON_MAP = {
  GraduationCap,
  Film,
  Calendar,
  FileCheck,
  MapPin,
  Zap,
};

const WEEK_DAYS = [
  { day: 'LUN', type: 'school', label: 'École' },
  { day: 'MAR', type: 'school', label: 'École' },
  { day: 'MER', type: 'company', label: 'Entreprise' },
  { day: 'JEU', type: 'company', label: 'Entreprise' },
  { day: 'VEN', type: 'company', label: 'Entreprise' },
];

const About = ({ onOpenCv }) => {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-[#0B0C0E] relative border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 reveal-init">
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#FF5555] font-semibold inline-flex items-center gap-2 mb-2">
            <User className="w-3.5 h-3.5" />
            <span>02 // PROFIL &amp; VALEUR AJOUTÉE ENTREPRISE</span>
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
            Pourquoi recruter Antony en Alternance ?
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-white/60 leading-relaxed font-light">
            Un profil rare combinant sens artistique du montage, maîtrise avancée d&apos;After
            Effects, expérience réelle en auto-entreprise et rigueur technique issue des
            Mathématiques &amp; Informatique.
          </p>
        </div>

        {/* 4 Recruiter Value Pillars Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {RECRUITER_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.number}
              onMouseMove={handleSpotlightMove}
              style={{ transitionDelay: `${idx * 80}ms` }}
              className="studio-card rounded-2xl p-6 flex flex-col justify-between reveal-init hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="font-mono text-xs font-bold px-2.5 py-1 rounded-md border"
                    style={{
                      color: pillar.accent,
                      backgroundColor: `${pillar.accent}15`,
                      borderColor: `${pillar.accent}35`,
                    }}
                  >
                    {pillar.number}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: pillar.accent }}
                  />
                </div>
                <h3 className="font-serif italic text-2xl text-white mb-1 leading-snug">
                  {pillar.title}
                </h3>
                <p
                  className="text-[11px] font-mono uppercase tracking-wider mb-3"
                  style={{ color: pillar.accent }}
                >
                  {pillar.subtitle}
                </p>
                <p className="text-xs text-white/65 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Profile Split: Studio Portrait + Bio & Interactive Alternance Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-24">
          {/* Column 1: Studio Portrait Card */}
          <div className="lg:col-span-5 reveal-init">
            <div
              onMouseMove={handleSpotlightMove}
              className="studio-card rounded-2xl overflow-hidden group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-black">
                <img
                  src={PROFILE.photoUrl}
                  alt="Antony Raimbault — Monteur Vidéo & Motion Designer"
                  className="w-full h-full object-cover object-[center_18%] group-hover:scale-104 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-black/15 opacity-85" />

                {/* Subtle Cinema Viewfinder Corners */}
                <div className="absolute inset-4 pointer-events-none opacity-45 group-hover:opacity-85 transition-opacity">
                  <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-white/80" />
                  <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-white/80" />
                  <div className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-white/80" />
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-white/80" />
                </div>

                {/* Top Camera Tag */}
                <div className="absolute top-4 left-4 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15 font-mono text-[10px] text-white/80 tracking-wider">
                  PORTRAIT // {PROFILE.age.toUpperCase()}
                </div>

                {/* Bottom Status Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 bg-black/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-[11px] text-white">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-medium">Alternance 2026–2028</span>
                  </div>
                  <span className="text-[10px] font-mono text-white/75 bg-black/75 border border-white/10 px-2.5 py-1 rounded-md">
                    IDF • 78 / PARIS
                  </span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-5 border-t border-white/10 bg-[#101218] flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-white text-sm">{PROFILE.fullName}</h3>
                  <p className="text-[11px] text-white/50 font-mono">{PROFILE.role}</p>
                </div>
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E03A3A]/15 hover:bg-[#E03A3A] border border-[#E03A3A]/35 text-xs text-[#FF6B6B] hover:text-white font-semibold transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Voir le CV</span>
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Bio, Interactive Weekly Rhythm & Alternance Details */}
          <div className="lg:col-span-7 reveal-init" style={{ transitionDelay: '120ms' }}>
            <div className="space-y-4 text-sm sm:text-[15px] text-white/75 font-light leading-relaxed mb-8">
              <p>
                Étudiant à <strong className="text-white font-medium">Paris&apos;Com Sup</strong> en{' '}
                <strong className="text-white font-medium">
                  BTS Audiovisuel (option Montage &amp; Post-production)
                </strong>
                , je recherche une entreprise en Île-de-France pour un contrat d&apos;alternance sur
                un rythme de <strong className="text-white font-medium">2 jours à l&apos;école et 3 jours en entreprise</strong>.
              </p>
              <p>
                Organisé, rigoureux et impliqué, j&apos;ai démarré mon activité de monteur en{' '}
                <strong className="text-white font-medium">auto-entreprise dès 2025</strong> afin de
                collaborer sur de vrais projets : podcasts média, vidéos YouTube longues, formats
                courts 9:16 et animations 100% motion design sous{' '}
                <strong className="text-white font-medium">After Effects</strong> et{' '}
                <strong className="text-white font-medium">Premiere Pro</strong>.
              </p>
              <p>
                Mon passage en{' '}
                <strong className="text-white font-medium">
                  Licence Mathématiques &amp; Informatique
                </strong>{' '}
                renforce mon profil avec une solide méthode de travail : projets structurés, gestion
                fluide des rushs et résolution autonome des contraintes techniques.
              </p>
            </div>

            {/* Alternance Synthesis & Visual Weekly Rhythm Card */}
            <div
              onMouseMove={handleSpotlightMove}
              className="studio-card rounded-2xl p-6 sm:p-7 mb-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h3 className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#FF5555] font-semibold">
                  Fiche de Synthèse Alternance
                </h3>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                  60% du temps en entreprise
                </span>
              </div>

              {/* Visual 5-Day Rhythm Bar */}
              <div className="mb-6 p-4 rounded-xl bg-black/35 border border-white/[0.07]">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-white/50 mb-2.5">
                  <span>Répartition hebdomadaire</span>
                  <span className="text-white/75">2j École / 3j Entreprise</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {WEEK_DAYS.map((item) => {
                    const isCompany = item.type === 'company';
                    return (
                      <div
                        key={item.day}
                        className={`rounded-lg p-2 sm:p-2.5 text-center border transition-all ${
                          isCompany
                            ? 'bg-[#E03A3A]/18 border-[#E03A3A]/45 text-white'
                            : 'bg-white/[0.04] border-white/10 text-white/60'
                        }`}
                      >
                        <span className="block font-mono text-[11px] font-bold">{item.day}</span>
                        <span
                          className={`block text-[9px] mt-0.5 truncate ${
                            isCompany ? 'text-[#FF8585] font-medium' : 'text-white/40'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 6 Key Facts Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ALTERNANCE_INFO.map((info) => {
                  const Icon = ICON_MAP[info.iconName] || FileCheck;
                  return (
                    <div
                      key={info.label}
                      className={`p-3.5 rounded-xl border transition-colors ${
                        info.highlight
                          ? 'bg-[#E03A3A]/10 border-[#E03A3A]/35'
                          : 'bg-black/30 border-white/[0.06] hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-white/50 uppercase tracking-wider mb-1">
                        <Icon
                          className={`w-3.5 h-3.5 ${
                            info.highlight ? 'text-[#FF5555]' : 'text-white/45'
                          }`}
                        />
                        <span>{info.label}</span>
                      </div>
                      <div
                        className={`text-xs ${
                          info.highlight ? 'text-white font-semibold' : 'text-white/90 font-medium'
                        }`}
                      >
                        {info.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.cvUrl}
                download="CV_Antony_Raimbault.pdf"
                className="inline-flex items-center gap-2 bg-white text-[#0B0C0E] hover:bg-[#E03A3A] hover:text-white px-6 py-3 rounded-full text-xs uppercase tracking-[0.13em] font-bold transition-all duration-300 hover:scale-[1.03] shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger mon CV (PDF)</span>
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 bg-white/[0.06] hover:bg-white/12 text-white border border-white/15 px-5 py-3 rounded-full text-xs uppercase tracking-wider font-medium transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Prévisualiser</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-white/75 hover:text-white px-4 py-3 rounded-full text-xs uppercase tracking-wider font-medium transition-colors"
              >
                <span>Proposer un entretien</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* PARCOURS SCOLAIRE & EXPÉRIENCES */}
        <div id="parcours" className="pt-16 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-14 reveal-init">
            <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#FF5555] font-semibold inline-block mb-1">
              TRAJECTOIRE &amp; TERRAIN
            </span>
            <h3 className="font-serif italic text-3xl sm:text-5xl text-white font-normal">
              Parcours Scolaire &amp; Professionnel
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-white/55 leading-relaxed font-light">
              L&apos;alliance d&apos;une formation audiovisuelle spécialisée, d&apos;une pratique
              concrète en post-production et d&apos;expériences de terrain exigeantes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Column A: Education */}
            <div
              onMouseMove={handleSpotlightMove}
              className="studio-card p-7 sm:p-8 rounded-2xl reveal-init"
            >
              <div className="flex items-center gap-3.5 mb-7 pb-5 border-b border-white/10">
                <span className="w-10 h-10 rounded-xl bg-[#E03A3A]/15 border border-[#E03A3A]/35 text-[#FF5555] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="font-serif italic text-2xl text-white leading-tight">
                    Parcours Scolaire
                  </h4>
                  <p className="text-[10px] text-white/45 font-mono uppercase tracking-wider">
                    Formations &amp; Diplômes
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {EDUCATION_DATA.map((item) => (
                  <div
                    key={item.title}
                    className="relative pl-6 border-l border-white/12 group hover:border-[#E03A3A] transition-colors"
                  >
                    <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1C1F2A] border-2 border-white/40 group-hover:border-[#E03A3A] group-hover:bg-[#E03A3A] transition-all" />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono text-[#FF5555] font-semibold">
                        {item.period}
                      </span>
                      <span className="text-[9.5px] font-mono uppercase tracking-wider text-white/55 bg-white/[0.05] border border-white/10 px-2 py-0.5 rounded">
                        {item.status}
                      </span>
                    </div>

                    <h5 className="text-sm font-semibold text-white">{item.title}</h5>
                    <p className="text-xs text-white/55 font-medium mb-1.5">{item.institution}</p>
                    <p className="text-xs text-white/65 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column B: Professional Experiences */}
            <div
              onMouseMove={handleSpotlightMove}
              className="studio-card p-7 sm:p-8 rounded-2xl reveal-init"
              style={{ transitionDelay: '120ms' }}
            >
              <div className="flex items-center gap-3.5 mb-7 pb-5 border-b border-white/10">
                <span className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="font-serif italic text-2xl text-white leading-tight">
                    Expériences Professionnelles
                  </h4>
                  <p className="text-[10px] text-white/45 font-mono uppercase tracking-wider">
                    Montage vidéo &amp; Expérience terrain
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {EXPERIENCE_DATA.map((item) => (
                  <div
                    key={item.role}
                    className="relative pl-6 border-l border-white/12 group hover:border-white/55 transition-colors"
                  >
                    <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#1C1F2A] border-2 border-white/40 group-hover:border-[#E03A3A] group-hover:bg-[#E03A3A] transition-all" />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-mono text-[#FF5555] font-semibold">
                        {item.period}
                      </span>
                      <span className="text-[9.5px] font-mono uppercase tracking-wider text-white/55 bg-white/[0.05] border border-white/10 px-2 py-0.5 rounded">
                        {item.tag}
                      </span>
                    </div>

                    <h5 className="text-sm font-semibold text-white">{item.role}</h5>
                    <p className="text-xs text-white/55 font-medium mb-1.5">{item.company}</p>
                    <p className="text-xs text-white/65 leading-relaxed font-light">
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
