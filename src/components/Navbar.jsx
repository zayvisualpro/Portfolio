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
    { id: 'home', num: '01', name: 'Intro', href: '#home' },
    { id: 'projects', num: '02', name: 'Films & Reel', href: '#projects' },
    { id: 'about', num: '03', name: 'Dossier', href: '#about' },
    { id: 'skills', num: '04', name: 'Labo & Outils', href: '#skills' },
    { id: 'contact', num: '05', name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-40 transition-all duration-300 top-0 sm:top-8 ${
        scrolled
          ? 'bg-[#070605]/92 backdrop-blur-xl border-b border-[#F3EDE2]/12 py-3'
          : 'bg-gradient-to-b from-[#070605]/90 via-[#070605]/45 to-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        {/* Minimal Architectural Brand Monogram */}
        <a href="#home" className="flex items-center gap-3 group shrink-0">
          <div className="w-8 h-8 border border-[#FF3B1F] bg-[#FF3B1F]/10 flex items-center justify-center font-display font-extrabold text-xs tracking-tight text-[#F3EDE2] group-hover:bg-[#FF3B1F] group-hover:text-[#070605] transition-colors">
            AR
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-[0.14em] text-xs sm:text-sm uppercase text-[#F3EDE2] leading-tight">
              {PROFILE.fullName}
            </span>
            <span className="text-[9px] font-mono tracking-[0.18em] text-[#FF3B1F] uppercase">
              POST-PROD // PARIS&apos;COM SUP
            </span>
          </div>
        </a>

        {/* Architectural Index Nav */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  isActive ? 'text-[#F3EDE2] font-semibold' : 'text-[#F3EDE2]/55 hover:text-[#F3EDE2]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 transition-colors ${
                    isActive ? 'bg-[#FF3B1F]' : 'bg-[#F3EDE2]/20 group-hover:bg-[#FF3B1F]/60'
                  }`}
                />
                <span className="text-[9px] text-[#F3EDE2]/35">{link.num}</span>
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>

        {/* Crisp Brutalist Action Strip */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            data-cursor="play"
            onClick={onOpenShowreel}
            className="inline-flex items-center gap-1.5 bg-[#FF3B1F] hover:bg-[#F3EDE2] text-[#070605] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors cursor-pointer"
            title="Lancer le Showreel 2026"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Reel &apos;26</span>
          </button>

          <button
            type="button"
            data-cursor="CV"
            onClick={onOpenCv}
            className="inline-flex items-center gap-1.5 border border-[#F3EDE2]/25 hover:border-[#F3EDE2] bg-transparent text-[#F3EDE2] px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer"
            title="Consulter ou télécharger le CV"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 bg-[#F3EDE2] text-[#070605] hover:bg-[#FF3B1F] hover:text-[#070605] px-4 py-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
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
            className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase bg-[#FF3B1F] text-[#070605] px-2.5 py-1.5 cursor-pointer"
          >
            <Play className="w-2.5 h-2.5 fill-current" />
            <span>Reel</span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="font-mono text-[10px] uppercase border border-[#F3EDE2]/25 px-2.5 py-1.5 text-[#F3EDE2] cursor-pointer"
          >
            CV
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-[#F3EDE2]/80 hover:text-[#F3EDE2] cursor-pointer"
            aria-label="Menu de navigation"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Editorial Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#070605]/98 backdrop-blur-2xl border-b border-[#F3EDE2]/15 px-6 py-6 space-y-2 animate-card-appear">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between py-2.5 border-b border-[#F3EDE2]/10 font-mono text-xs uppercase tracking-[0.18em] ${
                activeSection === link.id ? 'text-[#FF3B1F] font-bold' : 'text-[#F3EDE2]/75'
              }`}
            >
              <span>{link.name}</span>
              <span className="text-[10px] text-[#F3EDE2]/35">{link.num}</span>
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenCv();
              }}
              className="w-full py-3 border border-[#F3EDE2]/25 font-mono text-xs uppercase tracking-[0.18em] text-[#F3EDE2] cursor-pointer"
            >
              Consulter mon CV (PDF)
            </button>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-[#FF3B1F] text-[#070605] font-bold py-3 font-mono text-xs uppercase tracking-[0.18em]"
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
