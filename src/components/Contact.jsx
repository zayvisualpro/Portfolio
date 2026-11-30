import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Download,
  Eye,
  Send,
  MapPin,
  ArrowUpRight,
  CalendarCheck,
  Play,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { handleSpotlightMove } from '../hooks/useScrollReveal';

const TOPICS = [
  {
    id: 'entretien',
    label: 'Entretien Alternance',
    subject: "Proposition d'entretien — Alternance BTS Audiovisuel (Montage & Post-prod)",
    placeholder:
      'Bonjour Antony, nous avons consulté votre portfolio et souhaiterions échanger avec vous au sujet d’une alternance...',
  },
  {
    id: 'poste',
    label: 'Poste Montage / Motion',
    subject: 'Opportunité Alternance Montage Vidéo & Motion Design',
    placeholder:
      'Bonjour Antony, votre profil After Effects / Premiere Pro correspond à nos besoins de production...',
  },
  {
    id: 'infos',
    label: 'Renseignements',
    subject: "Demande d'informations — Alternance Paris'Com Sup",
    placeholder:
      'Bonjour Antony, pourriez-vous nous préciser vos disponibilités ainsi que le calendrier Paris’Com Sup ?',
  },
];

const Contact = ({ onOpenCv }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const buildEmailPayload = () => {
    const subject = company.trim()
      ? `${selectedTopic.subject} — ${company.trim()}`
      : selectedTopic.subject;
    const bodyText =
      message.trim() ||
      `Bonjour Antony,\n\nNous avons consulté votre portfolio et votre Showreel 2026.${
        company.trim() ? ` Au sein de ${company.trim()},` : ''
      } nous souhaiterions convenir d'un échange au sujet d'une alternance en montage & post-production.\n\nCordialement,`;
    return { subject, bodyText };
  };

  const handleOpenMailClient = (e) => {
    e.preventDefault();
    const { subject, bodyText } = buildEmailPayload();
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoUrl;
  };

  const handleCopyDraft = () => {
    const { subject, bodyText } = buildEmailPayload();
    const fullText = `À : ${PROFILE.email}\nObjet : ${subject}\n\n${bodyText}`;
    navigator.clipboard.writeText(fullText);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2600);
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#0B0C0E] relative border-t border-white/5 overflow-hidden"
    >
      {/* Subtle Ambient Bottom Red Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] bg-[#E03A3A]/[0.07] blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16 reveal-init">
          <span className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#FF5555] font-semibold inline-flex items-center gap-2 mb-2">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>04 // RECRUTEMENT &amp; CONTACT DIRECT</span>
          </span>
          <h2 className="font-serif italic text-4xl sm:text-6xl text-white font-normal leading-tight mb-4">
            Recruter Antony en Alternance
          </h2>
          <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed">
            Vous recherchez un alternant rigoureux, créatif et opérationnel sur After Effects &amp;
            Premiere Pro ? Échangeons par email pour organiser un entretien dès cette semaine.
          </p>
        </div>

        {/* Main 2-Column Recruiter Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch mb-12">
          {/* Left Column: Direct Actions (Email + CV + YouTube) */}
          <div className="lg:col-span-5 flex flex-col gap-5 reveal-init">
            {/* Email Card */}
            <div
              onMouseMove={handleSpotlightMove}
              className="studio-card p-6 rounded-2xl flex flex-col justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#E03A3A]/15 border border-[#E03A3A]/35 text-[#FF5555] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif italic text-xl text-white leading-tight mb-0.5">
                    Email Professionnel
                  </h3>
                  <p className="text-xs font-mono text-white/85 break-all">{PROFILE.email}</p>
                  <p className="text-[11px] text-white/45 mt-1">Réponse rapide sous 24h</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#E03A3A] hover:bg-[#c92a2a] text-white px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                >
                  <span>Écrire un email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
                    copiedEmail
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      : 'bg-white/[0.05] hover:bg-white/10 border-white/10 text-white/80 hover:text-white'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copier</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* CV Card */}
            <div
              onMouseMove={handleSpotlightMove}
              className="studio-card p-6 rounded-2xl flex flex-col justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 text-white flex items-center justify-center shrink-0">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif italic text-xl text-white leading-tight mb-0.5">
                    Curriculum Vitae (PDF)
                  </h3>
                  <p className="text-xs text-white/60 font-light">
                    Format A4 imprimable avec QR code vers le portfolio.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.cvUrl}
                  download="CV_Antony_Raimbault.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white text-[#0B0C0E] hover:bg-white/90 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center justify-center gap-1.5 bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white/80 hover:text-white px-4 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Aperçu</span>
                </button>
              </div>
            </div>

            {/* YouTube Playlist Card */}
            <a
              href={PROFILE.youtubePlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={handleSpotlightMove}
              className="studio-card p-5 rounded-2xl flex items-center justify-between gap-4 group hover:border-[#E03A3A]/40 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#E03A3A]/15 border border-[#E03A3A]/30 text-[#FF5555] flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Playlist YouTube Complète</p>
                  <p className="text-[11px] text-white/50">Toutes mes réalisations vidéo</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-white/45 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </div>

          {/* Right Column: Interactive Quick Interview Proposal Composer */}
          <form
            onSubmit={handleOpenMailClient}
            onMouseMove={handleSpotlightMove}
            className="lg:col-span-7 studio-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between gap-6 reveal-init"
            style={{ transitionDelay: '120ms' }}
          >
            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#FF5555] font-semibold block mb-1">
                  MESSAGE RAPIDE RECRUTEUR
                </span>
                <h3 className="font-serif italic text-2xl sm:text-3xl text-white">
                  Proposer un entretien en 30 secondes
                </h3>
                <p className="text-xs text-white/55 font-light mt-1">
                  Sélectionnez un sujet : votre message s&apos;ouvre pré-rempli dans votre
                  messagerie ou se copie en un clic.
                </p>
              </div>

              {/* Topic Selector Pills */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-white/50 mb-2">
                  Sujet de l&apos;échange
                </label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const active = selectedTopic.id === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#E03A3A]/18 border-[#E03A3A]/50 text-white'
                            : 'bg-white/[0.03] border-white/10 text-white/65 hover:text-white hover:border-white/20'
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Company Name Input */}
              <div>
                <label
                  htmlFor="recruiter-company"
                  className="block text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1.5"
                >
                  Entreprise / Studio / Agence (optionnel)
                </label>
                <input
                  id="recruiter-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ex. Studio Production Paris, Agence Média..."
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/12 focus:border-[#E03A3A] focus:outline-none text-xs sm:text-sm text-white placeholder:text-white/30 transition-colors"
                />
              </div>

              {/* Custom Message Textarea */}
              <div>
                <label
                  htmlFor="recruiter-message"
                  className="block text-[10px] font-mono uppercase tracking-wider text-white/50 mb-1.5"
                >
                  Message ou créneau d&apos;entretien (optionnel)
                </label>
                <textarea
                  id="recruiter-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={selectedTopic.placeholder}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/12 focus:border-[#E03A3A] focus:outline-none text-xs sm:text-sm text-white placeholder:text-white/30 transition-colors resize-none"
                />
              </div>
            </div>

            {/* Submit & Copy Fallback */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#E03A3A] hover:bg-[#c92a2a] text-white px-6 py-3.5 rounded-xl text-xs uppercase tracking-[0.14em] font-semibold transition-all shadow-[0_0_25px_rgba(224,58,58,0.35)] cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Ouvrir mon email pré-rempli</span>
              </button>

              <button
                type="button"
                onClick={handleCopyDraft}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                  copiedMessage
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                    : 'bg-white/[0.05] hover:bg-white/10 border-white/12 text-white/80 hover:text-white'
                }`}
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Message copié !</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copier le texte</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Mobility & Availability Strip */}
        <div className="text-center reveal-init">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 border border-white/10 rounded-full px-6 py-3 bg-white/[0.025] text-xs text-white/75">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Disponible pour la rentrée 2026 • Entretiens immédiats</span>
            </span>
            <span className="text-white/25 hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 text-white/65">
              <MapPin className="w-3.5 h-3.5 text-[#FF5555]" />
              <span>{PROFILE.city} / Mobilité Île-de-France</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
