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
  Loader2,
  AlertCircle,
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

const copyTextSafe = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
};

const Contact = ({ onOpenCv }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [senderEmail, setSenderEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const handleCopyEmail = async () => {
    await copyTextSafe(PROFILE.email);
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

  const { subject: liveSubject, bodyText: liveBody } = buildEmailPayload();
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(liveSubject)}&body=${encodeURIComponent(liveBody)}`;
  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    PROFILE.email
  )}&subject=${encodeURIComponent(liveSubject)}&body=${encodeURIComponent(liveBody)}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    liveSubject
  )}&body=${encodeURIComponent(liveBody)}`;

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (honeypot) return;

    if (!senderEmail.trim()) {
      setSubmitStatus('error');
      setFeedbackMsg(
        'Indiquez votre adresse email pour envoyer directement depuis le site, ou utilisez Gmail / Outlook ci-dessous.'
      );
      return;
    }

    setSubmitStatus('sending');
    setFeedbackMsg('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: liveSubject,
          _replyto: senderEmail.trim(),
          _template: 'table',
          _captcha: 'false',
          _url: 'https://zayvisualpro.github.io/Portfolio/',
          Sujet: selectedTopic.label,
          Email_Recruteur: senderEmail.trim(),
          Entreprise: company.trim() || 'Non précisée',
          Message: liveBody,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setSubmitStatus('success');
        setFeedbackMsg(
          'Votre message a bien été transmis à Antony Raimbault. Réponse rapide sous 24h.'
        );
        setSenderEmail('');
        setCompany('');
        setMessage('');
      } else {
        setSubmitStatus('error');
        setFeedbackMsg(
          "L'envoi direct nécessite l'activation initiale ou a été bloqué par votre navigateur. Utilisez Gmail ou Outlook ci-dessous en 1 clic."
        );
      }
    } catch {
      setSubmitStatus('error');
      setFeedbackMsg(
        "Impossible de joindre le serveur d'envoi direct. Cliquez sur Gmail ou Outlook ci-dessous pour envoyer votre message pré-rempli."
      );
    }
  };

  const handleCopyDraft = async () => {
    const fullText = `À : ${PROFILE.email}\nObjet : ${liveSubject}\n\n${liveBody}`;
    await copyTextSafe(fullText);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2600);
  };

  return (
    <section
      id="contact"
      className="bg-[#080709] text-[#E4ECE5] relative overflow-hidden"
    >
      {/* FULL-BLEED SUNFLOWER GOLD KINETIC POSTER RIBBON */}
      <div className="w-full h-1.5 palette-bar" aria-hidden="true" />
      <div className="w-full bg-[#FFBC42] text-[#080709] py-3.5 overflow-hidden border-b border-[#080709] select-none">
        <div className="animate-ticker flex items-center gap-8 font-display font-extrabold text-sm sm:text-base uppercase tracking-[0.14em]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (text, idx) => (
              <span key={idx} className="inline-flex items-center gap-8 shrink-0">
                <span>{text}</span>
                <span className="text-[#FF3B1F]">✦</span>
              </span>
            )
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-24 sm:py-32 relative z-10">
        {/* Giant Brutalist Header */}
        <div className="pb-12 mb-14 border-b border-[#E4ECE5]/15 reveal-init">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#73D2DE] font-bold block mb-4">
            05 // RECRUTEMENT &amp; CONTACT DIRECT
          </span>
          <h2 className="font-display font-extrabold uppercase text-[clamp(1.95rem,6.8vw,6.4rem)] leading-[0.88] tracking-[-0.04em] text-[#E4ECE5]">
            TRAVAILLONS{' '}
            <span className="font-serif italic font-normal lowercase tracking-normal text-[#73D2DE]">
              ensemble
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-sm sm:text-base text-[#E4ECE5]/72 font-light leading-relaxed">
            Vous recherchez un alternant fiable, créatif et opérationnel dès le premier jour sur
            After Effects &amp; Premiere Pro ? Envoyez-moi un message directement ci-dessous ou par
            email.
          </p>
        </div>

        {/* 2-Column Executive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Left 5 Cols: Direct Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5 reveal-init">
            {/* Email Block */}
            <div className="editorial-frame border-t-2 border-t-[#FF3B1F] p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#E4ECE5]/50 mb-4">
                  <span className="inline-flex items-center gap-2 text-[#FF3B1F] font-bold">
                    <Mail className="w-3.5 h-3.5" />
                    <span>EMAIL DIRECT</span>
                  </span>
                  <span className="text-[#73D2DE]">RÉPONSE &lt; 24H</span>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-serif italic text-2xl sm:text-3xl text-[#E4ECE5] hover:text-[#FFBC42] transition-colors break-all block"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#FF3B1F] hover:bg-[#FFBC42] text-[#080709] px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Écrire via Gmail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  data-cursor="COPIER"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                    copiedEmail
                      ? 'bg-[#FFBC42] border-[#FFBC42] text-[#080709] font-bold'
                      : 'border-[#73D2DE]/45 hover:border-[#73D2DE] text-[#73D2DE]'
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
            <div className="editorial-frame border-t-2 border-t-[#FFBC42] p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFBC42] font-bold block mb-2">
                  DOSSIER CANDIDATURE
                </span>
                <h3 className="font-serif italic text-2xl sm:text-3xl text-[#E4ECE5] mb-1">
                  Curriculum Vitae (PDF)
                </h3>
                <p className="text-xs text-[#E4ECE5]/62 font-light">
                  Version A4 imprimable avec QR code intégré vers le portfolio.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.cvUrl}
                  download="CV_Antony_Raimbault.pdf"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#FFBC42] hover:bg-[#73D2DE] text-[#080709] px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Télécharger</span>
                </a>
                <button
                  type="button"
                  data-cursor="CV"
                  onClick={onOpenCv}
                  className="inline-flex items-center justify-center gap-1.5 border border-[#218380] bg-[#218380]/20 hover:bg-[#218380] text-[#73D2DE] hover:text-[#E4ECE5] px-4 py-3 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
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
              className="editorial-frame border-t-2 border-t-[#8F2D56] p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 bg-[#8F2D56] text-[#FFBC42] flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#E4ECE5]">
                    Playlist YouTube Complète
                  </p>
                  <p className="text-xs text-[#E4ECE5]/55 font-light">
                    Accès direct à l&apos;ensemble de mes montages
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#FFBC42] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Right 7 Cols: Direct Working Recruiter Contact Form + Webmail Shortcuts */}
          <form
            onSubmit={handleSubmitForm}
            className="lg:col-span-7 editorial-frame border-t-2 border-t-[#218380] p-6 sm:p-9 flex flex-col justify-between gap-6 reveal-init"
            style={{ transitionDelay: '100ms' }}
          >
            {/* Anti-spam honeypot */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="space-y-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#73D2DE] font-bold block mb-1.5">
                  FORMULAIRE RECRUTEUR DIRECT
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-[#E4ECE5]">
                  Proposer un entretien en 30 secondes
                </h3>
                <p className="text-xs text-[#E4ECE5]/58 font-light mt-1">
                  Envoyez votre message directement depuis cette page ou ouvrez-le pré-rempli dans
                  Gmail / Outlook.
                </p>
              </div>

              {/* Topic Selector */}
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-2">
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
                            ? 'bg-[#218380] border-[#73D2DE] text-[#E4ECE5] font-bold'
                            : 'border-[#E4ECE5]/15 text-[#E4ECE5]/65 hover:border-[#73D2DE] hover:text-[#E4ECE5]'
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Email + Company Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="recruiter-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-1.5"
                  >
                    Votre email professionnel *
                  </label>
                  <input
                    id="recruiter-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      if (submitStatus !== 'idle') setSubmitStatus('idle');
                    }}
                    placeholder="prenom@entreprise.fr"
                    className="w-full px-4 py-3 bg-[#080709] border border-[#E4ECE5]/18 focus:border-[#73D2DE] focus:outline-none text-xs sm:text-sm text-[#E4ECE5] placeholder:text-[#E4ECE5]/30 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="recruiter-company"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-1.5"
                  >
                    Studio / Agence / Entreprise
                  </label>
                  <input
                    id="recruiter-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Ex. Boîte de prod, Agence Média..."
                    className="w-full px-4 py-3 bg-[#080709] border border-[#E4ECE5]/18 focus:border-[#73D2DE] focus:outline-none text-xs sm:text-sm text-[#E4ECE5] placeholder:text-[#E4ECE5]/30 transition-colors"
                  />
                </div>
              </div>

              {/* Message Textarea */}
              <div>
                <label
                  htmlFor="recruiter-message"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-1.5"
                >
                  Message ou créneau d&apos;entretien
                </label>
                <textarea
                  id="recruiter-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={selectedTopic.placeholder}
                  className="w-full px-4 py-3 bg-[#080709] border border-[#E4ECE5]/18 focus:border-[#73D2DE] focus:outline-none text-xs sm:text-sm text-[#E4ECE5] placeholder:text-[#E4ECE5]/30 transition-colors resize-none"
                />
              </div>

              {/* Live Status Feedback Banner */}
              {submitStatus === 'success' && (
                <div className="p-4 border border-[#73D2DE] bg-[#218380]/25 text-xs text-[#E4ECE5] flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#FFBC42] shrink-0 mt-0.5" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 border border-[#FF3B1F] bg-[#FF3B1F]/15 text-xs text-[#E4ECE5] flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#FFBC42] shrink-0 mt-0.5" />
                  <span>{feedbackMsg}</span>
                </div>
              )}
            </div>

            {/* Primary Send + Instant Webmail / Copy Alternatives */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={submitStatus === 'sending'}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#FFBC42] disabled:opacity-60 text-[#080709] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  {submitStatus === 'sending' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Envoi en cours...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                    copiedMessage
                      ? 'bg-[#FFBC42] border-[#FFBC42] text-[#080709] font-bold'
                      : 'border-[#73D2DE]/45 hover:border-[#73D2DE] text-[#73D2DE]'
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

              {/* Direct Webmail Open Links (Always visible & reliable on any OS/browser) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E4ECE5]/10 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E4ECE5]/50">
                <span>Ou ouvrir pré-rempli dans :</span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 border border-[#E4ECE5]/18 hover:border-[#FFBC42] text-[#E4ECE5]/80 hover:text-[#FFBC42] transition-colors"
                  >
                    Gmail ↗
                  </a>
                  <a
                    href={outlookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 border border-[#E4ECE5]/18 hover:border-[#73D2DE] text-[#E4ECE5]/80 hover:text-[#73D2DE] transition-colors"
                  >
                    Outlook ↗
                  </a>
                  <a
                    href={mailtoUrl}
                    className="px-2.5 py-1 border border-[#E4ECE5]/18 hover:border-[#FF3B1F] text-[#E4ECE5]/80 hover:text-[#FF3B1F] transition-colors"
                  >
                    App Mail ↗
                  </a>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Bottom Mobility Bar */}
        <div className="pt-6 border-t border-[#E4ECE5]/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E4ECE5]/65 reveal-init">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 bg-[#73D2DE]" />
            <span>RENTRÉE 2026 • ENTRETIENS IMMÉDIATS</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#FFBC42]">
            <MapPin className="w-3.5 h-3.5 text-[#FF3B1F]" />
            <span>{PROFILE.city} / MOBILITÉ ÎLE-DE-FRANCE</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
