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
    { id: 'home', num: '01', name: 'Intro', href: '#home', color: '#FF3B1F' },
    { id: 'projects', num: '02', name: 'Films & Reel', href: '#projects', color: '#FFBC42' },
    { id: 'about', num: '03', name: 'Dossier', href: '#about', color: '#8F2D56' },
    { id: 'skills', num: '04', name: 'Labo & Outils', href: '#skills', color: '#218380' },
    { id: 'contact', num: '05', name: 'Contact', href: '#contact', color: '#73D2DE' },
  ];

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-300 top-0 sm:top-8 ${
        scrolled
          ? 'bg-[#080709]/92 backdrop-blur-xl border-b border-[#F4EFE6]/12 py-3'
          : 'bg-gradient-to-b from-[#080709]/90 via-[#080709]/45 to-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Minimal Brand Monogram */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <div className="w-8 h-8 border border-[#FF3B1F] bg-[#8F2D56]/25 flex items-center justify-center font-display font-extrabold text-xs tracking-tight text-[#FFBC42] group-hover:bg-[#FF3B1F] group-hover:text-[#080709] transition-colors">
            AR
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-[0.14em] text-xs sm:text-sm uppercase text-[#F4EFE6] leading-tight">
              {PROFILE.fullName}
            </span>
            <span className="text-[9px] font-mono tracking-[0.18em] text-[#73D2DE] uppercase">
              POST-PROD // PARIS&apos;COM SUP
            </span>
          </div>
        </a>

        {/* Color-Coded Architectural Index Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-[#F4EFE6] font-semibold' : 'text-[#F4EFE6]/55 hover:text-[#F4EFE6]'
                }`}
              >
                <span
                  className="w-1.5 h-1.5 transition-transform group-hover:scale-125"
                  style={{
                    backgroundColor: isActive ? link.color : 'rgba(244,239,230,0.22)',
                  }}
                />
                <span className="text-[9px] text-[#F4EFE6]/35">{link.num}</span>
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Crisp Palette Action Strip */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            data-cursor="play"
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-1.5 bg-[#FF3B1F] hover:bg-[#FFBC42] text-[#080709] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
            title="Lancer le Showreel 2026"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Reel &apos;26</span>
          </button>

          <button
            type="button"
            data-cursor="CV"
            onClick={onOpenCv}
            className="inline-flex items-center gap-1.5 border border-[#73D2DE]/45 hover:border-[#73D2DE] hover:bg-[#218380]/25 text-[#73D2DE] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer"
            title="Consulter ou télécharger le CV"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 bg-[#FFBC42] text-[#080709] hover:bg-[#73D2DE] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
          >
            <span>Recruter</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase bg-[#FF3B1F] text-[#080709] px-2.5 py-1.5 cursor-pointer"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>Reel</span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="font-mono text-[10px] uppercase border border-[#73D2DE]/45 px-2.5 py-1.5 text-[#73D2DE] cursor-pointer"
          >
            CV
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-[#F4EFE6]/80 hover:text-[#FFBC42] cursor-pointer"
            aria-label="Menu de navigation"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Editorial Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#080709]/98 backdrop-blur-2xl border-b border-[#F4EFE6]/15 px-6 py-6 space-y-2 animate-card-appear">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between py-2.5 border-b border-[#F4EFE6]/10 font-mono text-xs uppercase tracking-[0.18em]"
              style={{ color: activeSection === link.id ? link.color : 'rgba(244,239,230,0.8)' }}
            >
              <span>{link.name}</span>
              <span className="text-[10px] opacity-50">{link.num}</span>
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenCv();
              }}
              className="w-full py-3 border border-[#73D2DE]/45 font-mono text-xs uppercase tracking-[0.18em] text-[#73D2DE] cursor-pointer"
            >
              Consulter mon CV (PDF)
            </button>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-[#FFBC42] text-[#080709] font-bold py-3 font-mono text-xs uppercase tracking-[0.18em]"
            >
              Proposer une Alternance ↗
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
