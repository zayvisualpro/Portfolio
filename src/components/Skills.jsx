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
  <div className="w-12 h-12 bg-[#8F2D56] border border-[#FFBC42] flex items-center justify-center text-[#FFBC42] font-display font-extrabold text-xl tracking-tight shrink-0 select-none">
    Ae
  </div>
);

const PremiereBadge = () => (
  <div className="w-12 h-12 bg-[#218380] border border-[#73D2DE] flex items-center justify-center text-[#73D2DE] font-display font-extrabold text-xl tracking-tight shrink-0 select-none">
    Pr
  </div>
);

const SWATCHES = [
  { hex: '#FFBC42', name: 'GOLD' },
  { hex: '#8F2D56', name: 'BERRY' },
  { hex: '#FF3B1F', name: 'SCARLET' },
  { hex: '#218380', name: 'TEAL' },
  { hex: '#73D2DE', name: 'FROST' },
];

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
      lut: 'TEAL & GOLD STUDIO REC.709',
    },
    {
      code: 'YT_03',
      label: 'Face Caméra YouTube',
      img: ytProject?.thumbnail,
      lut: 'WARM SUNFLOWER CONTRAST +16',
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
      accentColor: '#FFBC42',
      secondaryColor: '#8F2D56',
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
      accentColor: '#73D2DE',
      secondaryColor: '#218380',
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
      className="py-24 sm:py-32 bg-[#080709] text-[#B4E1E2] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 mb-16 border-b border-[#B4E1E2]/15 reveal-init">
          <div className="lg:col-span-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#73D2DE] font-semibold inline-flex items-center gap-2 mb-3">
              <Sliders className="w-3.5 h-3.5 text-[#218380]" />
              <span>04 // CHAMBRE NOIRE &amp; SAVOIR-FAIRE</span>
            </span>
            <h2 className="font-display font-extrabold uppercase text-[clamp(2rem,5.5vw,4.5rem)] tracking-[-0.035em] text-[#B4E1E2] leading-[0.92]">
              OUTILS{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#FFBC42]">
                &amp; Labo Post-Prod
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs sm:text-sm text-[#B4E1E2]/68 font-light leading-relaxed">
              Testez ci-dessous le moniteur interactif d&apos;étalonnage et découvrez mes logiciels
              phares reliés directement à leurs preuves vidéo.
            </p>
          </div>
        </div>

        {/* INTERACTIVE COLOR-GRADING BEFORE / AFTER DARKROOM LAB */}
        <div className="mb-16 border border-[#218380]/55 bg-[#100D11] reveal-init">
          <div className="px-4 sm:px-6 py-3 border-b border-[#B4E1E2]/12 bg-[#0B090C] flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#73D2DE]" />
              <span className="text-[#B4E1E2] font-bold">LABO ÉTALONNAGE INTERACTIF</span>
              <span className="hidden md:inline text-[#FFBC42]">— GLISSEZ LE CURSEUR</span>
            </div>

            <div className="flex items-center gap-1.5">
              {labSamples.map((sample, idx) => (
                <button
                  key={sample.code}
                  type="button"
                  onClick={() => setActiveLabIdx(idx)}
                  className={`px-3 py-1 border text-[9.5px] tracking-[0.15em] transition-colors cursor-pointer ${
                    activeLabIdx === idx
                      ? 'bg-[#218380] border-[#73D2DE] text-[#B4E1E2] font-bold'
                      : 'border-[#B4E1E2]/15 text-[#B4E1E2]/60 hover:text-[#73D2DE]'
                  }`}
                >
                  {sample.code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Interactive Draggable Split-Screen Monitor */}
            <div className="lg:col-span-8 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#B4E1E2]/12 bg-[#080709]">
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
                className="relative aspect-video w-full overflow-hidden border border-[#B4E1E2]/20 select-none cursor-ew-resize bg-black"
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
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#080709]/85 border border-[#73D2DE]/50 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#73D2DE] pointer-events-none">
                  S-LOG3 // RUSH BRUT
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#FFBC42] font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#080709] pointer-events-none">
                  MASTER REC.709 // GRADED
                </div>

                {/* Vertical Split Divider + Draggable Handle */}
                <div
                  className="absolute top-0 bottom-0 w-[2px] bg-[#FF3B1F] shadow-[0_0_16px_rgba(255,59,31,0.8)] pointer-events-none z-20"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#FF3B1F] text-[#080709] border-2 border-[#FFBC42] flex items-center justify-center shadow-2xl">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom Live LUT Readout */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-[#B4E1E2]/85 bg-[#080709]/80 px-3 py-1.5 border border-[#B4E1E2]/12 pointer-events-none">
                  <span>{currentSample.label}</span>
                  <span className="text-[#73D2DE] hidden sm:inline">LUT : {currentSample.lut}</span>
                  <span className="text-[#FFBC42]">SPLIT {Math.round(sliderPos)}%</span>
                </div>
              </div>
            </div>

            {/* Right Info Panel with 5-Color Calibration Swatches */}
            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#110D13]">
              <div className="space-y-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#73D2DE] font-semibold block">
                  SENS DU DÉTAIL VISUEL
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-[#B4E1E2] leading-tight">
                  Colorimétrie &amp; Finition Studio
                </h3>
                <p className="text-xs sm:text-sm text-[#B4E1E2]/72 font-light leading-relaxed">
                  Un bon montage ne s&apos;arrête pas au cut. J&apos;accorde un soin particulier à
                  l&apos;équilibre des teintes de peau, au contraste cinéma, à la lisibilité des
                  animations et à la cohérence sonore sur chaque livrable.
                </p>

                {/* Colorist Wheels using Antony's Exact Palette */}
                <div className="grid grid-cols-3 gap-2 pt-2 font-mono text-[9px] uppercase tracking-wider text-center">
                  <div className="p-3 border border-[#B4E1E2]/12 bg-[#080709]">
                    <div className="w-8 h-8 rounded-full mx-auto mb-2 border border-[#B4E1E2]/30 bg-[conic-gradient(from_0deg,#FFBC42,#8F2D56,#FF3B1F,#218380,#73D2DE,#FFBC42)] opacity-90" />
                    <span className="text-[#73D2DE]">LIFT</span>
                  </div>
                  <div className="p-3 border border-[#B4E1E2]/12 bg-[#080709]">
                    <div className="w-8 h-8 rounded-full mx-auto mb-2 border border-[#B4E1E2]/30 bg-[conic-gradient(from_120deg,#FFBC42,#8F2D56,#FF3B1F,#218380,#73D2DE,#FFBC42)] opacity-90" />
                    <span className="text-[#FFBC42]">GAMMA</span>
                  </div>
                  <div className="p-3 border border-[#B4E1E2]/12 bg-[#080709]">
                    <div className="w-8 h-8 rounded-full mx-auto mb-2 border border-[#B4E1E2]/30 bg-[conic-gradient(from_240deg,#FFBC42,#8F2D56,#FF3B1F,#218380,#73D2DE,#FFBC42)] opacity-90" />
                    <span className="text-[#FF3B1F]">GAIN</span>
                  </div>
                </div>

                {/* Live 5-Color Chart Bar */}
                <div className="grid grid-cols-5 gap-1 pt-1">
                  {SWATCHES.map((s) => (
                    <div key={s.hex} className="text-center">
                      <div className="h-3 w-full" style={{ backgroundColor: s.hex }} />
                      <span className="block font-mono text-[8px] text-[#B4E1E2]/45 mt-1">
                        {s.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#B4E1E2]/12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#B4E1E2]/55">
                <span>GLISSEZ À GAUCHE / DROITE</span>
                <button
                  type="button"
                  onClick={() => setSliderPos(50)}
                  className="text-[#FFBC42] hover:text-[#FF3B1F] font-bold cursor-pointer"
                >
                  RESET 50/50
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CORE ADOBE SOFTWARES: AFTER EFFECTS (BERRY + GOLD) & PREMIERE PRO (TEAL + FROSTED) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-14">
          {mainSoftwares.map((sw, index) => (
            <div
              key={sw.name}
              style={{
                transitionDelay: `${index * 100}ms`,
                borderTopColor: sw.accentColor,
                borderTopWidth: '3px',
              }}
              className="editorial-frame p-7 sm:p-8 flex flex-col justify-between reveal-init"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#B4E1E2]/10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 border font-semibold"
                      style={{
                        borderColor: sw.secondaryColor,
                        backgroundColor: `${sw.secondaryColor}30`,
                        color: sw.accentColor,
                      }}
                    >
                      {sw.tag}
                    </span>
                    {sw.badgeHighlight && (
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 bg-[#FFBC42] text-[#080709] font-bold">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{sw.badgeHighlight}</span>
                      </span>
                    )}
                  </div>
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 border"
                    style={{
                      color: sw.accentColor,
                      borderColor: `${sw.accentColor}65`,
                      backgroundColor: `${sw.accentColor}16`,
                    }}
                  >
                    {sw.badge}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  {sw.icon}
                  <h3 className="font-serif italic text-3xl sm:text-4xl text-[#B4E1E2]">
                    {sw.name}
                  </h3>
                </div>

                <p className="text-xs sm:text-[13.5px] text-[#B4E1E2]/72 font-light leading-relaxed mb-5">
                  {sw.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-7">
                  {sw.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 border border-[#B4E1E2]/15 text-[#B4E1E2]/82"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {/* NLE Keyframe Diamond Mastery Track (Zero Percentages) */}
                <div className="pt-5 border-t border-[#B4E1E2]/10 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#B4E1E2]/50">{sw.statusNote}</span>
                    <span className="font-bold" style={{ color: sw.accentColor }}>
                      {sw.masteryTitle}
                    </span>
                  </div>

                  <div className="relative w-full bg-[#B4E1E2]/10 h-2 flex items-center">
                    <div
                      className="h-full"
                      style={{
                        width: sw.barFill,
                        background: `linear-gradient(90deg, ${sw.secondaryColor} 0%, ${sw.accentColor} 100%)`,
                      }}
                    />
                    {sw.keyframes.map((pos) => (
                      <span
                        key={pos}
                        className="absolute w-2.5 h-2.5 rotate-45 border border-[#080709]"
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
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 border border-[#B4E1E2]/15 hover:border-[#FFBC42] bg-[#0B090C] text-left transition-colors cursor-pointer group"
                  >
                    <span className="text-xs text-[#B4E1E2]/85 group-hover:text-[#B4E1E2] truncate">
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

        {/* INTERACTIVE 5-STEP POST-PRODUCTION PIPELINE (ALL 5 PALETTE COLORS IN ORDER!) */}
        <div className="border border-[#B4E1E2]/15 bg-[#100D11] p-6 sm:p-9 mb-14 reveal-init">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#B4E1E2]/12">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#FFBC42] font-bold block mb-1">
                CHAÎNE DE PRODUCTION COMPLÈTE
              </span>
              <h3 className="font-serif italic text-3xl sm:text-4xl text-[#B4E1E2]">
                Du Dérushage au Master Final
              </h3>
            </div>

            <div className="flex items-center gap-1 font-mono text-[9px] uppercase">
              {PIPELINE_STEPS.map((s, idx) => {
                const isSelected = activePipeStep === idx;
                const darkText = s.color === '#FFBC42' || s.color === '#73D2DE' || s.color === '#FF3B1F';
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActivePipeStep(idx)}
                    style={
                      isSelected
                        ? {
                            backgroundColor: s.color,
                            borderColor: s.color,
                            color: darkText ? '#080709' : '#B4E1E2',
                          }
                        : { borderColor: `${s.color}55`, color: s.color }
                    }
                    className="px-2.5 py-1.5 border font-bold transition-all cursor-pointer"
                  >
                    {s.step}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#B4E1E2]/12">
            {PIPELINE_STEPS.map((item, idx) => {
              const isSelected = activePipeStep === idx;
              return (
                <div
                  key={item.step}
                  onMouseEnter={() => setActivePipeStep(idx)}
                  style={{
                    backgroundColor: isSelected ? `${item.color}1C` : '#0B090C',
                    borderTop: isSelected ? `3px solid ${item.color}` : '3px solid transparent',
                  }}
                  className="p-5 border-r border-b border-[#B4E1E2]/12 transition-all"
                >
                  <span
                    className="font-display font-extrabold text-2xl block mb-3"
                    style={{ color: item.color }}
                  >
                    {item.step}
                  </span>
                  <h4 className="font-serif italic text-2xl text-[#B4E1E2] leading-tight mb-2">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#B4E1E2]/68 font-light leading-relaxed">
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
                className="font-mono text-[10px] uppercase tracking-[0.12em] px-3 py-1.5 border border-[#B4E1E2]/14 text-[#B4E1E2]/78 hover:border-[#73D2DE] hover:text-[#73D2DE] transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* SOFT SKILLS, LANGUAGES & INTERESTS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#B4E1E2]/15 bg-[#100D11] reveal-init">
          <div className="lg:col-span-7 p-7 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#B4E1E2]/15">
            <h4 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#FFBC42] font-bold mb-5">
              QUALITÉS &amp; SAVOIR-ÊTRE EN ÉQUIPE
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {softSkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2.5 p-3 border border-[#B4E1E2]/10 bg-[#080709] text-xs text-[#B4E1E2]/85"
                >
                  <Check className="w-3.5 h-3.5 text-[#73D2DE] shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-8 grid grid-cols-2 gap-6 content-center">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#73D2DE] font-bold mb-3">
                <Globe className="w-3.5 h-3.5" />
                <span>Langues</span>
              </span>
              <p className="text-sm font-semibold text-[#B4E1E2]">Français — Natif</p>
              <p className="text-xs text-[#B4E1E2]/68 font-light mt-1">Anglais — Niveau B2</p>
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFBC42] font-bold mb-3">
                <Clapperboard className="w-3.5 h-3.5" />
                <span>Passions</span>
              </span>
              <p className="text-sm font-semibold text-[#B4E1E2]">Cinéma &amp; Réalisation</p>
              <p className="text-xs text-[#B4E1E2]/68 font-light mt-1 inline-flex items-center gap-1.5">
                <Dumbbell className="w-3.5 h-3.5 text-[#FF3B1F]" />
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
