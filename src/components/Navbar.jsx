import React, { useState, useEffect } from 'react';
import { Play, FileText, ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const Navbar = ({ activeSection, onOpenShowreel, onOpenCv }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 'home', name: 'Accueil', href: '#home' },
    { id: 'projects', name: 'Projets & Reel', href: '#projects' },
    { id: 'about', name: 'Alternance & Profil', href: '#about' },
    { id: 'skills', name: 'Compétences', href: '#skills' },
    { id: 'contact', name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-300 top-0 sm:top-8 ${
        scrolled
          ? 'bg-[#0B0C0E]/92 backdrop-blur-xl py-3 border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#0B0C0E]/90 via-[#0B0C0E]/50 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Brand & BTS Identity */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[#E03A3A]/15 border border-[#E03A3A]/40 flex items-center justify-center font-serif italic text-base font-semibold text-white group-hover:bg-[#E03A3A] transition-colors">
            AR
          </div>
          <div className="flex flex-col">
            <span className="tracking-[0.16em] text-xs sm:text-sm font-bold uppercase text-white group-hover:text-white/90 transition-colors leading-tight">
              {PROFILE.fullName}
            </span>
            <span className="text-[9px] font-mono tracking-wider text-[#FF5555] uppercase font-medium">
              BTS Audiovisuel • Post-Prod
            </span>
          </div>
        </a>

        {/* Desktop Navigation with Active Section Pill */}
        <div className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.07] backdrop-blur-md">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-[11px] uppercase tracking-[0.12em] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/12 text-white shadow-sm'
                    : 'text-white/60 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Desktop Quick Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-1.5 bg-[#E03A3A]/15 hover:bg-[#E03A3A] text-[#FF6B6B] hover:text-white border border-[#E03A3A]/35 px-3.5 py-2 rounded-full text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer"
            title="Regarder le Showreel 2026"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Showreel</span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-1.5 bg-white/[0.06] hover:bg-white/15 text-white border border-white/15 px-3.5 py-2 rounded-full text-[11px] font-medium tracking-wider uppercase transition-all duration-300 cursor-pointer"
            title="Aperçu et téléchargement du CV PDF"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 bg-white text-[#0B0C0E] hover:bg-[#E03A3A] hover:text-white px-4 py-2 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-300 shadow-sm"
          >
            <span>Recruter</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-1 text-[10px] font-mono uppercase bg-[#E03A3A]/20 border border-[#E03A3A]/40 px-2.5 py-1.5 rounded-full text-white cursor-pointer"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>Reel</span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="text-[10px] font-mono uppercase bg-white/10 border border-white/20 px-2.5 py-1.5 rounded-full text-white cursor-pointer"
          >
            CV PDF
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-white/80 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Menu de navigation"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-[#0B0C0E]/98 backdrop-blur-2xl border-b border-white/10 px-6 py-6 space-y-3 animate-card-appear">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block py-2 text-xs uppercase tracking-[0.16em] transition-colors ${
                activeSection === link.id
                  ? 'text-[#FF5555] font-semibold'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenCv();
              }}
              className="w-full text-center bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase cursor-pointer"
            >
              Consulter mon CV (PDF)
            </button>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-[#E03A3A] text-white py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase"
            >
              Me Contacter pour une Alternance
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
