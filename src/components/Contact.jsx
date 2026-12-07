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
  Play,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const TOPICS = [
  {
    id: 'entretien',
    label: 'Entretien Alternance',
    subject: "Proposition d'entretien — Alternance BTS Audiovisuel (Montage & Post-prod)",
    placeholder:
      "Bonjour Antony, nous avons consulté votre portfolio et souhaiterions convenir d'un échange au sujet d'une alternance...",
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
      "Bonjour Antony, pourriez-vous nous préciser vos disponibilités ainsi que le calendrier Paris'Com Sup ?",
  },
];

const TICKER_ITEMS = [
  'DISPONIBLE ALTERNANCE 2026',
  "PARIS'COM SUP",
  '2J ÉCOLE / 3J ENTREPRISE',
  'AFTER EFFECTS & PREMIERE PRO',
  'ÎLE-DE-FRANCE',
  'ENTRETIENS IMMÉDIATS',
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
      className="bg-[#070605] text-[#F3EDE2] relative overflow-hidden border-t border-[#F3EDE2]/15"
    >
      {/* FULL-BLEED VERMILION KINETIC POSTER RIBBON */}
      <div className="w-full bg-[#FF3B1F] text-[#070605] py-3.5 overflow-hidden border-b border-[#070605] select-none">
        <div className="animate-ticker flex items-center gap-8 font-display font-extrabold text-sm sm:text-base uppercase tracking-[0.14em]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (text, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 shrink-0">
                <span>{text}</span>
                <span className="text-[#070605]/45">✦</span>
              </span>
            )
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-24 sm:py-32 relative z-10">
        {/* Giant Brutalist Header */}
        <div className="pb-12 mb-14 border-b border-[#F3EDE2]/15 reveal-init">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#FF3B1F] font-bold block mb-4">
            05 // RECRUTEMENT &amp; CONTACT DIRECT
          </span>
          <h2 className="font-display font-extrabold uppercase text-[clamp(1.95rem,6.8vw,6.4rem)] leading-[0.88] tracking-[-0.04em] text-[#F3EDE2]">
            TRAVAILLONS{' '}
            <span className="font-serif italic font-normal lowercase tracking-normal text-[#FF3B1F]">
              ensemble
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-sm sm:text-base text-[#F3EDE2]/68 font-light leading-relaxed">
            Vous recherchez un alternant fiable, créatif et opérationnel dès le premier jour sur
            After Effects &amp; Premiere Pro ? Échangeons par email pour convenir d&apos;un
            entretien.
          </p>
        </div>

        {/* 2-Column Executive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Left 5 Cols: Direct Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5 reveal-init">
            {/* Email Block */}
            <div className="editorial-frame p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3EDE2]/45 mb-4">
                  <span className="inline-flex items-center gap-2 text-[#FF3B1F] font-bold">
                    <Mail className="w-3.5 h-3.5" />
                    <span>EMAIL DIRECT</span>
                  </span>
                  <span>RÉPONSE &lt; 24H</span>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-serif italic text-2xl sm:text-3xl text-[#F3EDE2] hover:text-[#FF3B1F] transition-colors break-all block"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#FF3B1F] hover:bg-[#F3EDE2] text-[#070605] px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Écrire un email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  data-cursor="COPIER"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                    copiedEmail
                      ? 'bg-[#E5C185] border-[#E5C185] text-[#070605] font-bold'
                      : 'border-[#F3EDE2]/20 hover:border-[#F3EDE2] text-[#F3EDE2]'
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

            {/* CV Block */}
            <div className="editorial-frame p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5C185] font-bold block mb-2">
                  DOSSIER CANDIDATURE
                </span>
                <h3 className="font-serif italic text-2xl sm:text-3xl text-[#F3EDE2] mb-1">
                  Curriculum Vitae (PDF)
                </h3>
                <p className="text-xs text-[#F3EDE2]/60 font-light">
                  Version A4 imprimable avec QR code intégré vers le portfolio.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.cvUrl}
                  download="CV_Antony_Raimbault.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#F3EDE2] hover:bg-[#FF3B1F] text-[#070605] px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger</span>
                </a>
                <button
                  type="button"
                  data-cursor="CV"
                  onClick={onOpenCv}
                  className="inline-flex items-center justify-center gap-1.5 border border-[#F3EDE2]/20 hover:border-[#F3EDE2] text-[#F3EDE2] px-4 py-3 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Aperçu</span>
                </button>
              </div>
            </div>

            {/* YouTube Playlist Block */}
            <a
              href={PROFILE.youtubePlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-frame p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 bg-[#FF3B1F] text-[#070605] flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#F3EDE2]">
                    Playlist YouTube Complète
                  </p>
                  <p className="text-xs text-[#F3EDE2]/55 font-light">
                    Accès direct à l&apos;ensemble de mes montages
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#FF3B1F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Right 7 Cols: 30-Second Recruiter Message Composer */}
          <form
            onSubmit={handleOpenMailClient}
            className="lg:col-span-7 editorial-frame p-6 sm:p-9 flex flex-col justify-between gap-6 reveal-init"
            style={{ transitionDelay: '100ms' }}
          >
            <div className="space-y-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FF3B1F] font-bold block mb-1.5">
                  COMPOSITEUR RAPIDE RECRUTEUR
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-[#F3EDE2]">
                  Proposer un entretien en 30 secondes
                </h3>
                <p className="text-xs text-[#F3EDE2]/55 font-light mt-1">
                  Choisissez un objet : votre message s&apos;ouvre pré-rempli dans votre messagerie
                  ou se copie en un clic.
                </p>
              </div>

              {/* Topic Selector */}
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3EDE2]/50 mb-2">
                  Sujet
                </label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const active = selectedTopic.id === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FF3B1F] border-[#FF3B1F] text-[#070605] font-bold'
                            : 'border-[#F3EDE2]/15 text-[#F3EDE2]/65 hover:border-[#F3EDE2]/50 hover:text-[#F3EDE2]'
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Company Input */}
              <div>
                <label
                  htmlFor="recruiter-company"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3EDE2]/50 mb-1.5"
                >
                  Studio / Agence / Entreprise (optionnel)
                </label>
                <input
                  id="recruiter-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Ex. Boîte de production Paris, Agence Média..."
                  className="w-full px-4 py-3 bg-[#070605] border border-[#F3EDE2]/18 focus:border-[#FF3B1F] focus:outline-none text-xs sm:text-sm text-[#F3EDE2] placeholder:text-[#F3EDE2]/30 transition-colors"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label
                  htmlFor="recruiter-message"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3EDE2]/50 mb-1.5"
                >
                  Message ou créneau d&apos;entretien (optionnel)
                </label>
                <textarea
                  id="recruiter-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={selectedTopic.placeholder}
                  className="w-full px-4 py-3 bg-[#070605] border border-[#F3EDE2]/18 focus:border-[#FF3B1F] focus:outline-none text-xs sm:text-sm text-[#F3EDE2] placeholder:text-[#F3EDE2]/30 transition-colors resize-none"
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#F3EDE2] text-[#070605] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Ouvrir mon email pré-rempli</span>
              </button>

              <button
                type="button"
                onClick={handleCopyDraft}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                  copiedMessage
                    ? 'bg-[#E5C185] border-[#E5C185] text-[#070605] font-bold'
                    : 'border-[#F3EDE2]/20 hover:border-[#F3EDE2] text-[#F3EDE2]'
                }`}
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Message copié</span>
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

        {/* Bottom Mobility Bar */}
        <div className="pt-6 border-t border-[#F3EDE2]/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F3EDE2]/60 reveal-init">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 bg-[#FF3B1F]" />
            <span>RENTRÉE 2026 • ENTRETIENS IMMÉDIATS</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#E5C185]">
            <MapPin className="w-3.5 h-3.5" />
            <span>{PROFILE.city} / MOBILITÉ ÎLE-DE-FRANCE</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
