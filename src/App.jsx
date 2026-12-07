import React, { useState, useEffect } from 'react';
import { ArrowUp, Play, Download } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Preloader from './components/Preloader';
import TimelineScrubber from './components/TimelineScrubber';
import CinemaCursor from './components/CinemaCursor';
import VideoModal from './components/VideoModal';
import CvModal from './components/CvModal';
import { useScrollReveal } from './hooks/useScrollReveal';
import { PROFILE, PROJECTS_DATA } from './data/portfolioData';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useScrollReveal();

  // Scroll-spy syncing TimelineScrubber and Navbar
  useEffect(() => {
    const sectionIds = ['home', 'projects', 'about', 'skills', 'contact'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -55% 0px',
        threshold: 0.01,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openShowreel = () => setSelectedProject(PROJECTS_DATA[0]);

  return (
    <div className="min-h-screen bg-[#070605] text-[#E4ECE5] font-sans antialiased relative selection:bg-[#FF3B1F] selection:text-[#070605] overflow-x-hidden">
      {/* Custom Spring-Following Cinema Cursor (desktop fine pointers only) */}
      <CinemaCursor />

      {/* Interactive Scrubbable NLE Timeline Bar */}
      <TimelineScrubber activeSection={activeSection} />

      {/* 35mm Film Slate Preloader (zero flicker, skippable) */}
      <Preloader />

      {/* Subtle 35mm Analog Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Minimal Architectural Studio Navigation */}
      <Navbar
        activeSection={activeSection}
        onOpenShowreel={openShowreel}
        onOpenCv={() => setCvModalOpen(true)}
      />

      {/* Main Content — Editorial Contrast Journey (Noir 35mm ↔ Papier Crème ↔ Chambre Noire) */}
      <main className="opacity-100">
        <Hero onOpenShowreel={openShowreel} onOpenCv={() => setCvModalOpen(true)} />
        <Projects onSelectProject={setSelectedProject} />
        <About onOpenCv={() => setCvModalOpen(true)} />
        <Skills onSelectProject={setSelectedProject} />
        <Contact onOpenCv={() => setCvModalOpen(true)} />
      </main>

      {/* Monumental Editorial Footer with 5-Color SMPTE Calibration Crown */}
      <footer className="bg-[#060507] overflow-hidden">
        <div className="w-full h-1.5 palette-bar" aria-hidden="true" />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-14 pb-10">
          <div className="pb-10 mb-8 border-b border-[#E4ECE5]/12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="font-display font-extrabold uppercase text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] text-[#E4ECE5]/92 leading-none">
              {PROFILE.fullName}{' '}
              <span className="font-serif italic font-normal text-[#FFBC42]">
                &apos;26
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
              <button
                type="button"
                data-cursor="play"
                onClick={openShowreel}
                className="inline-flex items-center gap-1.5 text-[#FF3B1F] hover:text-[#FFBC42] font-bold transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Showreel</span>
              </button>
              <span className="text-[#E4ECE5]/20">/</span>
              <a
                href={PROFILE.cvUrl}
                download="CV_Antony_Raimbault.pdf"
                className="inline-flex items-center gap-1.5 text-[#73D2DE] hover:text-[#FFBC42] transition-colors"
              >
                <Download className="w-3 h-3" />
                <span>CV PDF</span>
              </a>
              <span className="text-[#E4ECE5]/20">/</span>
              <a
                href="#home"
                className="inline-flex items-center gap-1 text-[#E4ECE5]/75 hover:text-[#FF3B1F] transition-colors"
              >
                <span>Haut</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/45">
            <span>
              © {new Date().getFullYear()} {PROFILE.fullName} — BTS AUDIOVISUEL PARIS&apos;COM SUP
            </span>
            <span className="text-[#73D2DE]/70">MONTAGE &amp; POST-PRODUCTION • ALTERNANCE 2J / 3J</span>
          </div>
        </div>
      </footer>

      {/* Global Interactive Cinema Screening Room Modal */}
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      {/* Global Interactive CV Quick-View Modal */}
      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}

export default App;
