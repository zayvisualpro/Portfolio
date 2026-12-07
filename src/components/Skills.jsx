import React, { useState, useRef, useEffect } from 'react';
import {
  Star,
  Play,
  Check,
  Globe,
  Clapperboard,
  Dumbbell,
  MoveHorizontal,
  Sliders,
} from 'lucide-react';
import { PIPELINE_STEPS, PROJECTS_DATA } from '../data/portfolioData';

const AfterEffectsBadge = () => (
  <div className="w-12 h-12 bg-[#00005B] border border-[#CF96FD] flex items-center justify-center text-[#CF96FD] font-display font-extrabold text-xl tracking-tight shrink-0 select-none">
    Ae
  </div>
);

const PremiereBadge = () => (
  <div className="w-12 h-12 bg-[#00005B] border border-[#9999FF] flex items-center justify-center text-[#9999FF] font-display font-extrabold text-xl tracking-tight shrink-0 select-none">
    Pr
  </div>
);

const Skills = ({ onSelectProject }) => {
  const [sliderPos, setSliderPos] = useState(52);
  const [isDraggingLab, setIsDraggingLab] = useState(false);
  const [activeLabIdx, setActiveLabIdx] = useState(0);
  const [activePipeStep, setActivePipeStep] = useState(2);
  const labRef = useRef(null);

  useEffect(() => {
    if (!isDraggingLab) return;
    const onMove = (e) => {
      if (!labRef.current) return;
      const rect = labRef.current.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      setSliderPos(Math.min(94, Math.max(6, pct)));
    };
    const onUp = () => setIsDraggingLab(false);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [isDraggingLab]);

  const motionProject = PROJECTS_DATA.find((p) => p.code === 'MOTION_04');
  const interviewProject = PROJECTS_DATA.find((p) => p.code === 'MEDIA_02');
  const ytProject = PROJECTS_DATA.find((p) => p.code === 'YT_03');

  const labSamples = [
    {
      code: 'MEDIA_02',
      label: 'Interview / Podcast',
      img: interviewProject?.thumbnail,
      lut: 'REC.709 STUDIO TEAL & SKIN LOCK',
    },
    {
      code: 'YT_03',
      label: 'Face Caméra YouTube',
      img: ytProject?.thumbnail,
      lut: 'WARM TUNGSTEN CONTRAST +16',
    },
  ];

  const currentSample = labSamples[activeLabIdx];

  const updateSliderFromClientX = (clientX) => {
    if (!labRef.current) return;
    const rect = labRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(94, Math.max(6, pct)));
  };

  const mainSoftwares = [
    {
      name: 'Adobe After Effects',
      icon: <AfterEffectsBadge />,
      tag: 'Motion & Compositing',
      badge: 'Très Haute Maîtrise',
      badgeHighlight: 'Outil N°1 • Prédilection',
      statusNote: 'Cœur d’expertise créative',
      masteryTitle: 'Très Haute Maîtrise (Prédilection)',
      desc: "Animations vectorielles 2D/3D, typographie cinétique, incrustations fond vert, tracking de mouvement, habillage graphique complet et vulgarisation visuelle de niveau agence.",
      capabilities: [
        'Motion Design 2D / 3D',
        'Tracking & Incrustation',
        'Typographie Cinétique',
        'Compositing Avancé',
      ],
      keyframes: [16, 46, 74, 97],
      barFill: '100%',
      accentColor: '#CF96FD',
      proofLabel: 'Preuve vidéo : Pourquoi pas sur Mars ? (Full Motion 60 FPS)',
      proofProject: motionProject,
    },
    {
      name: 'Adobe Premiere Pro',
      icon: <PremiereBadge />,
      tag: 'Montage & Post-Production',
      badge: 'Très Bonne Maîtrise',
      badgeHighlight: null,
      statusNote: 'Workflow fluide en production',
      masteryTitle: 'Très Bonne Maîtrise',
      desc: "Dérushage intensif, montage narratif cut et rythmé, découpage multicam, nettoyage et mixage audio, workflow proxies légers et exports calibrés multi-formats.",
      capabilities: [
        'Montage Cut & Narratif',
        'Multicam & Mixage Audio',
        'Workflow Proxies Légers',
        'Exports Tous Formats',
      ],
      keyframes: [20, 52, 84],
      barFill: '86%',
      accentColor: '#9999FF',
      proofLabel: 'Preuve vidéo : Les Extraterriens (Montage Média)',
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
      className="py-24 sm:py-32 bg-[#070605] text-[#F3EDE2] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-16 border-b border-[#F3EDE2]/15 reveal-init">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#FF3B1F] font-semibold inline-flex items-center gap-2 mb-3">
              <Sliders className="w-3.5 h-3.5" />
              <span>04 // CHAMBRE NOIRE &amp; SAVOIR-FAIRE</span>
            </span>
            <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,5.5vw,4.5rem)] tracking-[-0.035em] text-[#F3EDE2] leading-[0.92]">
              OUTILS{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#FF3B1F]">
                &amp; Labo Post-Prod
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs sm:text-sm text-[#F3EDE2]/65 font-light leading-relaxed">
              Testez ci-dessous le moniteur interactif d&apos;étalonnage et découvrez mes logiciels
              phares reliés directement à leurs preuves vidéo.
            </p>
          </div>
        </div>

        {/* INTERACTIVE COLOR-GRADING BEFORE / AFTER DARKROOM LAB */}
        <div className="mb-16 border border-[#F3EDE2]/18 bg-[#0C0B09] reveal-init">
          {/* Monitor Top HUD */}
          <div className="px-4 sm:px-6 py-3 border-b border-[#F3EDE2]/12 bg-[#090807] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#FF3B1F]" />
              <span className="text-[#F3EDE2] font-bold">LABO ÉTALONNAGE INTERACTIF</span>
              <span className="hidden md:inline text-[#F3EDE2]/35">— GLISSEZ LE CURSEUR</span>
            </div>

            <div className="flex items-center gap-1.5">
              {labSamples.map((sample, idx) => (
                <button
                  key={sample.code}
                  type="button"
                  onClick={() => setActiveLabIdx(idx)}
                  className={`px-3 py-1 border text-[9.5px] tracking-[0.15em] transition-colors cursor-pointer ${
                    activeLabIdx === idx
                      ? 'bg-[#FF3B1F] border-[#FF3B1F] text-[#070605] font-bold'
                      : 'border-[#F3EDE2]/15 text-[#F3EDE2]/60 hover:text-[#F3EDE2]'
                  }`}
                >
                  {sample.code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Interactive Draggable Split-Screen Monitor */}
            <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#F3EDE2]/12 bg-[#070605]">
              <div
                ref={labRef}
                data-cursor="drag"
                onMouseDown={(e) => {
                  setIsDraggingLab(true);
                  updateSliderFromClientX(e.clientX);
                }}
                onTouchMove={(e) => {
                  if (e.touches[0]) updateSliderFromClientX(e.touches[0].clientX);
                }}
                onTouchStart={(e) => {
                  if (e.touches[0]) updateSliderFromClientX(e.touches[0].clientX);
                }}
                className="relative aspect-video w-full overflow-hidden border border-[#F3EDE2]/20 select-none cursor-ew-resize bg-black"
                role="slider"
                aria-label="Comparateur étalonnage avant et après"
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={Math.round(sliderPos)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(6, p - 5));
                  if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(94, p + 5));
                }}
              >
                {/* RIGHT / UNDER LAYER: FINAL GRADED MASTER */}
                <img
                  src={currentSample.img}
                  alt={`${currentSample.label} — Grade Final`}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover contrast-112 saturate-115 brightness-102"
                />

                {/* LEFT / CLIPPED LAYER: FLAT RAW LOG CAMERA FEED */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={currentSample.img}
                    alt={`${currentSample.label} — Rush Log Brut`}
                    draggable={false}
                    className="w-full h-full object-cover saturate-[0.28] contrast-[0.74] brightness-[1.08] sepia-[0.09]"
                  />
                </div>

                {/* Corner Labels */}
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#070605]/85 border border-[#F3EDE2]/20 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#F3EDE2]/75 pointer-events-none">
                  S-LOG3 // RUSH BRUT
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#FF3B1F] font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#070605] pointer-events-none">
                  MASTER REC.709 // GRADED
                </div>

                {/* Vertical Split Divider + Draggable Handle */}
                <div
                  className="absolute top-0 bottom-0 w-[2px] bg-[#FF3B1F] shadow-[0_0_16px_rgba(255,59,31,0.8)] pointer-events-none z-20"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#FF3B1F] text-[#070605] border-2 border-[#F3EDE2] flex items-center justify-center shadow-2xl">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom Live LUT Readout */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#F3EDE2]/80 bg-[#070605]/75 px-3 py-1.5 border border-[#F3EDE2]/12 pointer-events-none">
                  <span>{currentSample.label}</span>
                  <span className="text-[#E5C185] hidden sm:inline">LUT : {currentSample.lut}</span>
                  <span>SPLIT {Math.round(sliderPos)}%</span>
                </div>
              </div>
            </div>

            {/* Right Info Panel */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#0F0D0B]">
              <div className="space-y-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E5C185] font-semibold block">
                  SENS DU DÉTAIL VISUEL
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-[#F3EDE2] leading-tight">
                  Colorimétrie &amp; Finition Studio
                </h3>
                <p className="text-xs sm:text-sm text-[#F3EDE2]/70 font-light leading-relaxed">
                  Un bon montage ne s&apos;arrête pas au cut. J&apos;accorde un soin particulier à
                  l&apos;équilibre des teintes de peau, au contraste cinéma, à la lisibilité des
                  animations et à la cohérence sonore sur chaque livrable.
                </p>

                {/* Mini Color Wheels Visual Accent */}
                <div className="grid grid-cols-3 gap-2 pt-2 font-mono text-[9px] uppercase tracking-wider text-center">
                  <div className="p-3 border border-[#F3EDE2]/12 bg-[#070605]">
                    <div className="w-8 h-8 rounded-full mx-auto mb-2 border border-[#F3EDE2]/30 bg-[conic-gradient(from_0deg,#ff3b1f,#e5c185,#3b82f6,#a855f7,#ff3b1f)] opacity-75" />
                    <span className="text-[#F3EDE2]/60">LIFT</span>
                  </div>
                  <div className="p-3 border border-[#F3EDE2]/12 bg-[#070605]">
                    <div className="w-8 h-8 rounded-full mx-auto mb-2 border border-[#F3EDE2]/30 bg-[conic-gradient(from_120deg,#ff3b1f,#e5c185,#3b82f6,#a855f7,#ff3b1f)] opacity-75" />
                    <span className="text-[#F3EDE2]/60">GAMMA</span>
                  </div>
                  <div className="p-3 border border-[#F3EDE2]/12 bg-[#070605]">
                    <div className="w-8 h-8 rounded-full mx-auto mb-2 border border-[#F3EDE2]/30 bg-[conic-gradient(from_240deg,#ff3b1f,#e5c185,#3b82f6,#a855f7,#ff3b1f)] opacity-75" />
                    <span className="text-[#F3EDE2]/60">GAIN</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F3EDE2]/12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3EDE2]/50">
                <span>GLISSEZ À GAUCHE / DROITE</span>
                <button
                  type="button"
                  onClick={() => setSliderPos(50)}
                  className="text-[#FF3B1F] hover:text-[#F3EDE2] font-bold cursor-pointer"
                >
                  RESET 50/50
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CORE ADOBE SOFTWARES: AFTER EFFECTS (N°1) & PREMIERE PRO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-14">
          {mainSoftwares.map((sw, index) => (
            <div
              key={sw.name}
              style={{ transitionDelay: `${index * 100}ms` }}
              className="editorial-frame p-7 sm:p-8 flex flex-col justify-between reveal-init"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#F3EDE2]/10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 border border-[#FF3B1F]/40 text-[#FF3B1F]">
                      {sw.tag}
                    </span>
                    {sw.badgeHighlight && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 bg-[#CF96FD]/15 border border-[#CF96FD]/45 text-[#E5C3FF] font-bold">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{sw.badgeHighlight}</span>
                      </span>
                    )}
                  </div>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 border"
                    style={{
                      color: sw.accentColor,
                      borderColor: `${sw.accentColor}55`,
                      backgroundColor: `${sw.accentColor}14`,
                    }}
                  >
                    {sw.badge}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  {sw.icon}
                  <h3 className="font-serif italic text-3xl sm:text-4xl text-[#F3EDE2]">
                    {sw.name}
                  </h3>
                </div>

                <p className="text-xs sm:text-[13.5px] text-[#F3EDE2]/70 font-light leading-relaxed mb-5">
                  {sw.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-7">
                  {sw.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-[#F3EDE2]/14 text-[#F3EDE2]/80"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {/* NLE Keyframe Diamond Mastery Track (Zero Percentages) */}
                <div className="pt-5 border-t border-[#F3EDE2]/10 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#F3EDE2]/45">{sw.statusNote}</span>
                    <span className="font-bold" style={{ color: sw.accentColor }}>
                      {sw.masteryTitle}
                    </span>
                  </div>

                  <div className="relative w-full bg-[#F3EDE2]/10 h-2 flex items-center">
                    <div
                      className="h-full"
                      style={{
                        width: sw.barFill,
                        backgroundColor: sw.accentColor,
                      }}
                    />
                    {sw.keyframes.map((pos) => (
                      <span
                        key={pos}
                        className="absolute w-2.5 h-2.5 rotate-45 border border-[#070605]"
                        style={{
                          left: `calc(${pos}% - 5px)`,
                          backgroundColor: sw.accentColor,
                        }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                {/* Clickable Proof Link directly into Cinema Modal */}
                {sw.proofProject && onSelectProject && (
                  <button
                    type="button"
                    data-cursor="play"
                    onClick={() => onSelectProject(sw.proofProject)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 border border-[#F3EDE2]/15 hover:border-[#FF3B1F] bg-[#0A0908] text-left transition-colors cursor-pointer group"
                  >
                    <span className="text-xs text-[#F3EDE2]/85 group-hover:text-[#F3EDE2] truncate">
                      {sw.proofLabel}
                    </span>
                    <span
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase font-bold shrink-0"
                      style={{ color: sw.accentColor }}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>LIRE</span>
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* INTERACTIVE 5-STEP POST-PRODUCTION PIPELINE */}
        <div className="border border-[#F3EDE2]/15 bg-[#0C0B09] p-6 sm:p-9 mb-14 reveal-init">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#F3EDE2]/12">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FF3B1F] font-bold block mb-1">
                CHAÎNE DE PRODUCTION COMPLÈTE
              </span>
              <h3 className="font-serif italic text-3xl sm:text-4xl text-[#F3EDE2]">
                Du Dérushage au Master Final
              </h3>
            </div>

            {/* Synchronized Mini NLE Sequence Bar */}
            <div className="flex items-center gap-1 font-mono text-[9px] uppercase">
              {PIPELINE_STEPS.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActivePipeStep(idx)}
                  className={`px-2.5 py-1.5 border transition-all cursor-pointer ${
                    activePipeStep === idx
                      ? 'bg-[#FF3B1F] border-[#FF3B1F] text-[#070605] font-bold'
                      : 'border-[#F3EDE2]/15 text-[#F3EDE2]/55 hover:border-[#F3EDE2]/45'
                  }`}
                >
                  {s.step}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#F3EDE2]/12">
            {PIPELINE_STEPS.map((item, idx) => {
              const isSelected = activePipeStep === idx;
              return (
                <div
                  key={item.step}
                  onMouseEnter={() => setActivePipeStep(idx)}
                  className={`p-5 border-r border-b border-[#F3EDE2]/12 transition-colors ${
                    isSelected ? 'bg-[#FF3B1F]/10' : 'bg-[#090807]'
                  }`}
                >
                  <span
                    className={`font-display font-extrabold text-2xl block mb-3 ${
                      isSelected ? 'text-[#FF3B1F]' : 'text-[#F3EDE2]/35'
                    }`}
                  >
                    {item.step}
                  </span>
                  <h4 className="font-serif italic text-2xl text-[#F3EDE2] leading-tight mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#F3EDE2]/65 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Savoir-faire Tags */}
          <div className="mt-7 flex flex-wrap gap-2">
            {expertises.map((item) => (
              <span
                key={item}
                className="font-mono text-[10px] uppercase tracking-[0.12em] px-3 py-1.5 border border-[#F3EDE2]/14 text-[#F3EDE2]/75 hover:border-[#FF3B1F] hover:text-[#F3EDE2] transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* SOFT SKILLS, LANGUAGES & INTERESTS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#F3EDE2]/15 bg-[#0C0B09] reveal-init">
          <div className="lg:col-span-7 p-7 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#F3EDE2]/15">
            <h4 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#FF3B1F] font-bold mb-5">
              QUALITÉS &amp; SAVOIR-ÊTRE EN ÉQUIPE
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {softSkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2.5 p-3 border border-[#F3EDE2]/10 bg-[#080706] text-xs text-[#F3EDE2]/85"
                >
                  <Check className="w-3.5 h-3.5 text-[#FF3B1F] shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-8 grid grid-cols-2 gap-6 content-center">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF3B1F] font-bold mb-3">
                <Globe className="w-3.5 h-3.5" />
                <span>Langues</span>
              </span>
              <p className="text-sm font-semibold text-[#F3EDE2]">Français — Natif</p>
              <p className="text-xs text-[#F3EDE2]/65 font-light mt-1">Anglais — Niveau B2</p>
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF3B1F] font-bold mb-3">
                <Clapperboard className="w-3.5 h-3.5" />
                <span>Passions</span>
              </span>
              <p className="text-sm font-semibold text-[#F3EDE2]">Cinéma &amp; Réalisation</p>
              <p className="text-xs text-[#F3EDE2]/65 font-light mt-1 inline-flex items-center gap-1.5">
                <Dumbbell className="w-3.5 h-3.5 text-[#E5C185]" />
                <span>Pratique Sportive</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
