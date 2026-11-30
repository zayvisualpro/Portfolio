import React from 'react';
import {
  Layers,
  Star,
  Play,
  CheckCircle2,
  Globe,
  Clapperboard,
  Dumbbell,
  Sliders,
} from 'lucide-react';
import { PIPELINE_STEPS, PROJECTS_DATA } from '../data/portfolioData';
import { handleSpotlightMove } from '../hooks/useScrollReveal';

const AfterEffectsIcon = () => (
  <div className="w-13 h-13 rounded-xl bg-[#00005B] border-2 border-[#CF96FD]/85 flex items-center justify-center text-[#CF96FD] font-black text-xl tracking-tight shadow-[0_0_25px_rgba(207,150,253,0.28)] group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(207,150,253,0.5)] transition-all duration-300 shrink-0 select-none">
    Ae
  </div>
);

const PremiereIcon = () => (
  <div className="w-13 h-13 rounded-xl bg-[#00005B] border-2 border-[#9999FF]/85 flex items-center justify-center text-[#9999FF] font-black text-xl tracking-tight shadow-[0_0_25px_rgba(153,153,255,0.28)] group-hover:scale-105 group-hover:shadow-[0_0_30px_rgba(153,153,255,0.5)] transition-all duration-300 shrink-0 select-none">
    Pr
  </div>
);

const Skills = ({ onSelectProject }) => {
  const motionProject = PROJECTS_DATA.find((p) => p.code === 'MOTION_04');
  const interviewProject = PROJECTS_DATA.find((p) => p.code === 'MEDIA_02');

  const mainSoftwares = [
    {
      name: 'Adobe After Effects',
      icon: <AfterEffectsIcon />,
      tag: 'Motion & Compositing',
      badge: 'Très Haute Maîtrise',
      badgeHighlight: 'Outil de prédilection',
      statusNote: 'Outil N°1 • Cœur d’expertise',
      masteryTitle: 'Très Haute Maîtrise (Prédilection)',
      desc: "Animations vectorielles 2D/3D, typographie cinétique, incrustations fond vert, tracking de mouvement, habillage graphique complet et vulgarisation visuelle de niveau studio.",
      capabilities: [
        'Motion Design 2D / 3D',
        'Tracking & Incrustation',
        'Typographie Cinétique',
        'Compositing Avancé',
      ],
      keyframes: [18, 48, 76, 98],
      barFill: '100%',
      accentColor: '#CF96FD',
      proofLabel: 'Voir la preuve : Pourquoi pas sur Mars ? (Full Motion 60 FPS)',
      proofProject: motionProject,
    },
    {
      name: 'Adobe Premiere Pro',
      icon: <PremiereIcon />,
      tag: 'Montage & Post-Production',
      badge: 'Très Bonne Maîtrise',
      badgeHighlight: null,
      statusNote: 'Workflow fluide en production',
      masteryTitle: 'Très Bonne Maîtrise',
      desc: "Dérushage intensif, montage narratif cut et rythmé, synchronisation multicam, mixage vocal et sound design, gestion de proxies légers et exports multi-supports.",
      capabilities: [
        'Montage Cut & Narratif',
        'Multicam & Mixage Audio',
        'Workflow Proxies Légers',
        'Exports Tous Formats',
      ],
      keyframes: [22, 54, 84],
      barFill: '86%',
      accentColor: '#9999FF',
      proofLabel: 'Voir la preuve : Les Extraterriens (Interview Média)',
      proofProject: interviewProject,
    },
  ];

  const expertises = [
    'Montage Rythmique & Storytelling',
    'Color Grading & Étalonnage Cinéma',
    'Sound Design & Mixage Audio',
    'Motion Design & Typographie Animée',
    'Formats Courts (Reels, TikTok, Shorts)',
    "Rétention d'Attention & Hook Visuel",
    'Organisation des Chutes & Gestion des Rushs',
    'Workflow Proxy & Optimisation Rendu',
  ];

  const softSkills = [
    'Organisé & Minutieux',
    'Sens des responsabilités',
    "Esprit d'équipe & Courtoisie",
    "Bienveillant & À l'écoute",
    'Grande adaptabilité',
    'Curieux & Force de proposition',
  ];

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 bg-[#0D0F13] relative border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 reveal-init">
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#FF5555] font-semibold inline-flex items-center gap-2 mb-2">
            <Sliders className="w-3.5 h-3.5" />
            <span>03 // OUTILS &amp; SAVOIR-FAIRE</span>
          </span>
          <h2 className="font-serif italic text-4xl sm:text-5xl lg:text-6xl text-white font-normal leading-tight">
            Compétences &amp; Outils de Production
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-white/60 leading-relaxed font-light">
            Une maîtrise opérationnelle de la suite vidéo Adobe enrichie par une méthodologie
            rigoureuse et un savoir-être adapté aux studios et agences.
          </p>
        </div>

        {/* Core Adobe Softwares Grid (After Effects N°1 + Premiere Pro) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          {mainSoftwares.map((sw, index) => (
            <div
              key={sw.name}
              onMouseMove={handleSpotlightMove}
              style={{ transitionDelay: `${index * 120}ms` }}
              className="studio-card p-7 sm:p-8 rounded-2xl transition-all duration-400 hover:-translate-y-1.5 relative overflow-hidden group reveal-init flex flex-col justify-between"
            >
              <div>
                {/* Top Tags */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#FF6B6B] px-2.5 py-1 rounded-md bg-[#E03A3A]/10 border border-[#E03A3A]/25">
                      {sw.tag}
                    </span>
                    {sw.badgeHighlight && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-wider text-[#E1BFFF] px-2.5 py-1 rounded-full bg-[#CF96FD]/15 border border-[#CF96FD]/35">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{sw.badgeHighlight}</span>
                      </span>
                    )}
                  </div>

                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold"
                    style={{
                      backgroundColor: `${sw.accentColor}1A`,
                      color: sw.accentColor,
                      border: `1px solid ${sw.accentColor}45`,
                    }}
                  >
                    <span>{sw.badge}</span>
                  </span>
                </div>

                {/* Software Identity */}
                <div className="flex items-center gap-4 mb-4">
                  {sw.icon}
                  <h3 className="font-serif italic text-2xl sm:text-3xl text-white">
                    {sw.name}
                  </h3>
                </div>

                <p className="text-xs sm:text-[13px] text-white/65 leading-relaxed font-light mb-5">
                  {sw.desc}
                </p>

                {/* Concrete Capabilities */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {sw.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-white/80"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {/* NLE Keyframe Mastery Track (No percentages!) */}
                <div className="pt-5 border-t border-white/10 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-white/50 text-[11px] font-mono">{sw.statusNote}</span>
                    <span
                      className="font-mono text-[11px] font-semibold"
                      style={{ color: sw.accentColor }}
                    >
                      {sw.masteryTitle}
                    </span>
                  </div>

                  <div className="relative w-full bg-white/[0.06] h-2.5 rounded-full overflow-visible flex items-center">
                    <div
                      className="h-full rounded-full transition-all duration-1000 group-hover:brightness-115"
                      style={{
                        width: sw.barFill,
                        background: `linear-gradient(90deg, ${sw.accentColor}80 0%, ${sw.accentColor} 100%)`,
                      }}
                    />
                    {/* Keyframe Diamond Markers */}
                    {sw.keyframes.map((pos) => (
                      <span
                        key={pos}
                        className="absolute w-2.5 h-2.5 rotate-45 border border-[#0B0C0E] shadow-sm"
                        style={{
                          left: `calc(${pos}% - 5px)`,
                          backgroundColor: sw.accentColor,
                        }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                {/* Clickable Proof Link directly to VideoModal */}
                {sw.proofProject && onSelectProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(sw.proofProject)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-left transition-all cursor-pointer group/proof"
                  >
                    <span className="text-[11px] text-white/80 group-hover/proof:text-white font-medium truncate">
                      {sw.proofLabel}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 text-[10px] font-mono uppercase font-semibold shrink-0"
                      style={{ color: sw.accentColor }}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Voir</span>
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 5-Step Post-Production Pipeline */}
        <div
          onMouseMove={handleSpotlightMove}
          className="studio-card p-6 sm:p-9 rounded-2xl mb-12 reveal-init"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 pb-5 border-b border-white/10">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#FF5555] font-semibold inline-flex items-center gap-1.5 mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>MAÎTRISE DE BOUT EN BOUT</span>
              </span>
              <h3 className="font-serif italic text-2xl sm:text-3xl text-white">
                Du Dérushage au Master Final
              </h3>
            </div>
            <span className="text-[11px] font-mono text-white/45">
              Autonomie sur l&apos;ensemble de la chaîne créative
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PIPELINE_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-black/30 border border-white/[0.07] hover:border-[#E03A3A]/35 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold text-[#FF5555] block mb-2">
                    {item.step}
                  </span>
                  <h4 className="text-xs font-semibold text-white mb-1.5">{item.title}</h4>
                  <p className="text-[11.5px] text-white/60 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Savoir-faire tags */}
          <div className="mt-7 pt-6 border-t border-white/[0.07] flex flex-wrap justify-center gap-2">
            {expertises.map((item) => (
              <span
                key={item}
                className="px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[11.5px] text-white/80 font-light hover:border-[#E03A3A]/50 hover:bg-[#E03A3A]/10 hover:text-white transition-all duration-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Soft Skills, Languages & Interests Bento */}
        <div
          onMouseMove={handleSpotlightMove}
          className="studio-card p-7 sm:p-9 rounded-2xl reveal-init"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Soft Skills */}
            <div className="lg:col-span-7">
              <h4 className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/55 font-semibold mb-4">
                Qualités &amp; Savoir-Être en Équipe
              </h4>
              <div className="flex flex-wrap gap-2.5">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs text-white/85 font-light hover:border-white/25 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5555] shrink-0" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Languages & Interests */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8 grid grid-cols-2 gap-6 text-xs">
              <div>
                <span className="inline-flex items-center gap-1.5 text-white/45 text-[10px] uppercase font-mono tracking-wider mb-2">
                  <Globe className="w-3.5 h-3.5 text-[#FF5555]" />
                  <span>Langues</span>
                </span>
                <p className="text-white font-medium">Français — Natif</p>
                <p className="text-white/70 font-light mt-1">Anglais — Niveau B2</p>
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 text-white/45 text-[10px] uppercase font-mono tracking-wider mb-2">
                  <Clapperboard className="w-3.5 h-3.5 text-[#FF5555]" />
                  <span>Centres d&apos;intérêt</span>
                </span>
                <p className="text-white font-medium">Cinéma &amp; Réalisation</p>
                <p className="text-white/70 font-light mt-1 inline-flex items-center gap-1.5">
                  <Dumbbell className="w-3 h-3 text-white/45" />
                  <span>Pratique Sportive</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
