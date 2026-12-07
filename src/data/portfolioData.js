const BASE = import.meta.env.BASE_URL;

export const PROFILE = {
  fullName: 'Antony Raimbault',
  age: '18 ans',
  role: 'Monteur Vidéo & Post-Production',
  school: "Paris'Com Sup",
  degree: 'BTS Audiovisuel — Option Montage & Post-production',
  rhythm: '2j École / 3j Entreprise',
  rhythmLong: '2 jours école / 3 jours en entreprise',
  contract: 'Apprentissage ou Professionnalisation',
  location: 'Île-de-France (78 / Paris)',
  city: '78200 Magnanville',
  email: 'antony.raimbault@outlook.com',
  cvUrl: `${BASE}CV_Antony_Raimbault.pdf`,
  photoUrl: `${BASE}antony-photo.jpg`,
  youtubePlaylistUrl: 'https://www.youtube.com/playlist?list=PL6zcl_V6SX6pAC6WW5jwMEbRu0CLiV6nD',
  availability: 'Disponible pour entretiens dès maintenant',
};

export const PALETTE = {
  gold: '#FFBC42',    // Sunflower Gold
  berry: '#8F2D56',   // Vintage Berry
  scarlet: '#FF3B1F', // Scarlet Fire
  teal: '#218380',    // Teal
  frosted: '#73D2DE', // Frosted Blue
};

export const TIMELINE_CHAPTERS = [
  { id: 'home', code: 'V1', label: '01_INTRO', title: 'Accueil', color: '#FF3B1F', start: 0, width: 18 },
  { id: 'projects', code: 'V2', label: '02_REEL', title: 'Projets & Showreel', color: '#FFBC42', start: 18, width: 27 },
  { id: 'about', code: 'V3', label: '03_PROFIL', title: 'Alternance & Profil', color: '#8F2D56', start: 45, width: 24 },
  { id: 'skills', code: 'V4', label: '04_LABO', title: 'Labo & Outils', color: '#218380', start: 69, width: 17 },
  { id: 'contact', code: 'A1', label: '05_CONTACT', title: 'Recrutement', color: '#73D2DE', start: 86, width: 14 },
];

export const PROJECTS_DATA = [
  {
    id: 1,
    code: 'REEL_01',
    fps: '24 FPS',
    timecode: '00:00:24:12',
    duration: 'Bande Démo',
    title: 'SHOWREEL 2026 — Antony Raimbault',
    shortTitle: 'SHOWREEL 2026',
    category: 'Showreel / Bande Démo Officielle',
    description:
      "Condensé de mes meilleures réalisations : rythme millimétré, transitions organiques, motion design sur-mesure sous After Effects, étalonnage et sound design immersif.",
    recruiterImpact:
      "Démontre en moins d'une minute ma polyvalence complète en post-production, du découpage narratif à l'habillage motion design.",
    role: 'Direction créative, Montage, Motion Design, Sound Design',
    tools: ['After Effects', 'Premiere Pro'],
    competencies: ['Storytelling', 'Découpage cut', 'Motion Design', 'Sound design', 'Colorimétrie'],
    youtubeId: 'tRWgQEUkUFQ',
    thumbnail: `${BASE}thumbnails/video1.jpg`,
    isShort: false,
    featured: true,
    tag: 'Showreel',
  },
  {
    id: 2,
    code: 'MEDIA_02',
    fps: '24 FPS',
    timecode: '00:14:08:00',
    duration: 'Format Long',
    title: "Les Extraterriens — Ce qu'il a Découvert sur le Sommeil",
    shortTitle: 'Les Extraterriens',
    category: 'Format Média / Interview & Podcast',
    description:
      "Montage éditorial au format média pour le podcast Les Extraterriens : découpage fluide de l'interview, gestion du rythme d'écoute, étalonnage cinéma et mixage vocal soigné.",
    recruiterImpact:
      "Prouve ma maîtrise des codes télé/média actuels : clarté narrative, montage multicam fluide et traitement audio broadcast.",
    role: 'Montage Interview, Étalonnage, Sound Design',
    tools: ['Premiere Pro', 'After Effects'],
    competencies: ['Interview / Podcast', 'Découpage multicam', 'Étalonnage', 'Mixage voix'],
    youtubeId: 'kfTu-HMpctM',
    thumbnail: `${BASE}thumbnails/video6.jpg`,
    isShort: false,
    featured: false,
    tag: 'Interview',
  },
  {
    id: 3,
    code: 'YT_03',
    fps: '24 FPS',
    timecode: '00:08:32:15',
    duration: 'Format Long',
    title: 'Composer sa Musique — Piano Man',
    shortTitle: 'Composer sa Musique',
    category: 'Vidéo YouTube / Face Caméra',
    description:
      "Montage rythmé pour la chaîne YouTube « Composer sa musique ». Travail précis sur la respiration musicale, les inserts visuels, la dynamique face caméra et l'illustration sonore.",
    recruiterImpact:
      "Illustre ma capacité à collaborer en autonomie avec un créateur récurrent tout en respectant une identité éditoriale forte.",
    role: 'Montage, Dérushage, Habillage & Sound Design',
    tools: ['Premiere Pro', 'After Effects'],
    competencies: ['Face Caméra', 'Rythme musical', 'Habillage visuel', 'Illustration sonore'],
    youtubeId: 'vHmqPZg0ZCA',
    thumbnail: `${BASE}thumbnails/video5.jpg`,
    isShort: false,
    featured: false,
    tag: 'YouTube',
  },
  {
    id: 4,
    code: 'MOTION_04',
    fps: '60 FPS',
    timecode: '00:01:45:00',
    duration: 'Full Motion',
    title: 'Pourquoi nous ne vivrons jamais sur Mars ?',
    shortTitle: 'Pourquoi pas sur Mars ?',
    category: 'Full Motion Design / Vulgarisation',
    description:
      "Production 100% motion design conçue sous After Effects : animations vectorielles fluides en 60 FPS, mise en scène typographique, transitions de caméra et spatialisation sonore.",
    recruiterImpact:
      "Met en lumière mon outil de prédilection (After Effects) et ma capacité à vulgariser des concepts complexes avec un rendu agence.",
    role: 'After Effects, Motion 2D/3D, Sound FX',
    tools: ['After Effects'],
    competencies: ['After Effects', 'Animation vectorielle', 'Typographie cinétique', 'Design sonore'],
    youtubeId: '8hfBgBFFDIg',
    thumbnail: `${BASE}thumbnails/video2.jpg`,
    isShort: true,
    featured: false,
    tag: 'Motion Design',
  },
  {
    id: 5,
    code: 'SHORT_05',
    fps: '30 FPS',
    timecode: '00:00:58:20',
    duration: 'Format 9:16',
    title: "E-Commerce & Stratégie d'Acquisition",
    shortTitle: 'E-Commerce',
    category: 'Format Vertical Business & Social Ads',
    description:
      "Montage vertical ultra-rythmé pensé pour la rétention dès les 3 premières secondes : hook visuel, graphiques animés, sous-titrage dynamique et structure orientée conversion.",
    recruiterImpact:
      "Montre ma compréhension des enjeux marketing/acquisition des marques et agences social media (Reels, TikTok, Shorts).",
    role: 'Montage rétention, Motion Graphique, Sous-titrage',
    tools: ['After Effects', 'Premiere Pro'],
    competencies: ['Format 9:16', 'Hook visuel', 'Sous-titres dynamiques', 'Cadence pub'],
    youtubeId: 'a5WcmkAlVe0',
    thumbnail: `${BASE}thumbnails/video3.jpg`,
    isShort: true,
    featured: false,
    tag: 'Shorts',
  },
  {
    id: 6,
    code: 'STREAM_06',
    fps: '60 FPS',
    timecode: '00:11:15:08',
    duration: 'Best-Of',
    title: "L'ÉVOLUTION de mon JEU INDÉ ! (Best-Of)",
    shortTitle: 'Évolution Jeu Indé',
    category: 'Gaming & Divertissement',
    description:
      "Best-of de stream énergique issu d'un dérushage volumineux : timing comique précis, tracking d'effets, sound design percutant et montage haute cadence.",
    recruiterImpact:
      "Démontre mon endurance sur le dérushage lourd et ma maîtrise du rythme comique et de la synchronisation image/son.",
    role: 'Dérushage intensif, Montage Best-Of, Sound Design',
    tools: ['Premiere Pro', 'After Effects'],
    competencies: ['Dérushage volumineux', 'Timing comique', 'Tracking & FX', 'Sync audio'],
    youtubeId: 's2YAkoRdJjY',
    thumbnail: `${BASE}thumbnails/video4.jpg`,
    isShort: false,
    featured: false,
    tag: 'Gaming',
  },
];

export const RECRUITER_PILLARS = [
  {
    number: '01',
    accent: '#FF3B1F',
    title: 'Double maîtrise Adobe',
    subtitle: 'After Effects en outil N°1 + Premiere Pro',
    description:
      "Capable d'assurer un montage narratif propre et de le sublimer directement en motion design 2D/3D, titrage cinématique et compositing sans dépendre d'un autre prestataire.",
  },
  {
    number: '02',
    accent: '#FFBC42',
    title: 'Déjà confronté au réel',
    subtitle: 'Auto-entrepreneur depuis 2025',
    description:
      "Habitué aux vrais briefs clients, aux délais serrés, aux allers-retours de validation et aux livrables multi-formats (YouTube long, Podcasts média, Shorts 9:16).",
  },
  {
    number: '03',
    accent: '#8F2D56',
    title: 'Esprit créatif & logique',
    subtitle: 'BTS Audiovisuel + Licence Maths & Info',
    description:
      "Mon année en Maths & Informatique m'apporte une rigueur rare en post-production : arborescences propres, gestion des proxies, résolution autonome des pépins techniques.",
  },
  {
    number: '04',
    accent: '#218380',
    title: 'Présence forte en studio',
    subtitle: '3 jours / semaine en entreprise',
    description:
      "Rythme 2j école (Paris'Com Sup) / 3j entreprise permettant de suivre de vrais dossiers de production dans la durée en contrat d'apprentissage ou de professionnalisation.",
  },
];

export const ALTERNANCE_INFO = [
  { label: 'École', value: "Paris'Com Sup", iconName: 'GraduationCap', highlight: true },
  { label: 'Diplôme préparé', value: 'BTS Audiovisuel (Montage & Post-prod)', iconName: 'Film' },
  { label: 'Rythme hebdomadaire', value: '2 jours école / 3 jours entreprise', iconName: 'Calendar', highlight: true },
  { label: 'Contrat', value: 'Apprentissage ou Professionnalisation', iconName: 'FileCheck' },
  { label: 'Mobilité', value: 'Île-de-France (78 / Paris & environs)', iconName: 'MapPin' },
  { label: 'Disponibilité', value: 'Rentrée 2026 • Entretiens immédiats', iconName: 'Zap' },
];

export const EDUCATION_DATA = [
  {
    period: '2026 — Présent',
    status: 'En cours',
    title: 'BTS Audiovisuel (Option Montage & Post-production)',
    institution: "Paris'Com Sup",
    description:
      "Approfondissement des techniques de montage narratif, de la dramaturgie visuelle, des workflows professionnels, de l'étalonnage et du mixage sonore.",
  },
  {
    period: '2025 — 2026',
    status: 'Formation universitaire',
    title: 'Licence Mathématiques & Informatique',
    institution: 'UVSQ — Université de Versailles',
    description:
      "Acquisition d'une solide rigueur logique, d'une aisance avec les environnements informatiques et d'une méthodologie d'optimisation technique.",
  },
  {
    period: '2021 — 2025',
    status: 'Diplômé',
    title: 'Baccalauréat Général',
    institution: 'Lycée Léopold Sédar Senghor',
    description:
      "Formation générale complète développant l'analyse critique, la culture visuelle et la précision rédactionnelle.",
  },
];

export const EXPERIENCE_DATA = [
  {
    period: 'Depuis 2025',
    role: 'Monteur Vidéo & Motion Designer',
    company: 'Auto-entreprise',
    tag: 'Post-Production',
    description:
      "Prestations complètes de montage et post-production pour créateurs YouTube et formats média : dérushage, narration rythmée, motion design After Effects, étalonnage et sound design.",
  },
  {
    period: 'Mars — Mai 2026',
    role: 'Équipier Drive',
    company: 'Auchan Buchelay',
    tag: 'Cadence & Rigueur',
    description:
      "Préparation minutieuse des commandes au terminal mobile sous délais serrés, accueil courtois de la clientèle et gestion efficace de fortes cadences en équipe.",
  },
  {
    period: 'Juillet 2023',
    role: 'Agent Polyvalent',
    company: 'Mairie de Magnanville',
    tag: "Esprit d'Équipe",
    description:
      "Entretien des équipements communaux, coordination quotidienne avec les équipes municipales et respect strict des consignes de sécurité.",
  },
];

export const PIPELINE_STEPS = [
  {
    step: '01',
    color: '#FFBC42',
    title: 'Dérushage & Structure',
    desc: 'Organisation rigoureuse des rushs, sélection des meilleures prises, création de proxies fluides et découpage narratif.',
  },
  {
    step: '02',
    color: '#8F2D56',
    title: 'Montage & Rythme',
    desc: 'Montage cut, multicam et storytelling calibré pour la rétention : chaque coupe sert le propos et maintient l’attention.',
  },
  {
    step: '03',
    color: '#FF3B1F',
    title: 'Motion Design & Habillage',
    desc: 'Animations vectorielles 2D/3D, typographie cinétique, tracking et compositing sur-mesure dans After Effects.',
  },
  {
    step: '04',
    color: '#218380',
    title: 'Étalonnage & Sound Design',
    desc: 'Harmonisation colorimétrique cinéma, nettoyage vocal, mixage équilibré et habillage sonore immersif.',
  },
  {
    step: '05',
    color: '#73D2DE',
    title: 'Livraison Multi-Formats',
    desc: 'Exports propres et optimisés pour chaque canal de diffusion : 16:9 YouTube/Broadcast et 9:16 Reels/Shorts/TikTok.',
  },
];
