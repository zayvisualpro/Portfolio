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
      className="fixed inset-0 z-[1100] bg-[#050403]/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Aperçu du CV d'Antony Raimbault"
    >
      <div
        className="w-full max-w-4xl h-[90vh] bg-[#100D11] border border-[#F4EFE6]/20 shadow-[0_30px_100px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full h-1 palette-bar" aria-hidden="true" />
        {/* Top Toolbar */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#F4EFE6]/12 bg-[#080709] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-8 h-8 bg-[#FFBC42] text-[#080709] shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-xs font-bold text-[#F4EFE6] truncate">
                CV_Antony_Raimbault.pdf
              </p>
              <p className="text-[10px] font-mono text-[#73D2DE] truncate">
                BTS Audiovisuel • Paris&apos;Com Sup • 2j École / 3j Entreprise
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.cvUrl}
              download="CV_Antony_Raimbault.pdf"
              className="inline-flex items-center gap-1.5 bg-[#FF3B1F] hover:bg-[#F3EDE2] text-[#070605] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Télécharger</span>
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#F3EDE2]/20 hover:border-[#F3EDE2] text-[#F3EDE2]/80 hover:text-[#F3EDE2] px-3 py-2 font-mono text-xs uppercase tracking-wider transition-colors"
              title="Ouvrir dans un nouvel onglet"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Onglet</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 px-2.5 py-2 bg-[#F3EDE2] hover:bg-[#FF3B1F] text-[#070605] text-xs font-mono font-bold transition-colors cursor-pointer"
              aria-label="Fermer l'aperçu du CV"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-[#1A1815] relative">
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
