import React, { useEffect } from 'react';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CvModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1100] bg-[#050608]/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Aperçu du CV d'Antony Raimbault"
    >
      <div
        className="w-full max-w-4xl h-[90vh] bg-[#0F1117] border border-white/15 rounded-2xl sm:rounded-3xl shadow-[0_30px_100px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Toolbar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0A0B0F] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#E03A3A]/15 border border-[#E03A3A]/30 text-[#FF5555] shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">CV_Antony_Raimbault.pdf</p>
              <p className="text-[10px] font-mono text-white/45 truncate">
                BTS Audiovisuel • Paris&apos;Com Sup • Rythme 2j / 3j
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cvUrl}
              download="CV_Antony_Raimbault.pdf"
              className="inline-flex items-center gap-1.5 bg-[#E03A3A] hover:bg-[#c92a2a] text-white px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger</span>
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors"
              title="Ouvrir dans un nouvel onglet"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Nouvel onglet</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition-colors cursor-pointer"
              aria-label="Fermer l'aperçu du CV"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-[#1A1C23] relative">
          <iframe
            src={`${PROFILE.cvUrl}#view=FitH`}
            title="Curriculum Vitae Antony Raimbault"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
};

export default CvModal;
