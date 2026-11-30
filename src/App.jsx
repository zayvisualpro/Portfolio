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
import VideoModal from './components/VideoModal';
import CvModal from './components/CvModal';
import { useScrollReveal } from './hooks/useScrollReveal';
import { PROFILE, PROJECTS_DATA } from './data/portfolioData';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useScrollReveal();

  // Scroll-spy to keep both TimelineScrubber and Navbar synced with current section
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
    <div className="min-h-screen bg-[#0B0C0E] text-[#EDEDED] font-sans antialiased relative selection:bg-[#E03A3A] selection:text-white overflow-x-hidden">
      {/* Interactive Scrubbable NLE Timeline Bar */}
      <TimelineScrubber activeSection={activeSection} />

      {/* Cinema Slate Preloader (zero flicker, skippable) */}
      <Preloader />

      {/* Subtle 35mm Analog Film Grain */}
      <div className="film-grain" aria-hidden="true" />

      {/* Fixed Studio Navigation */}
      <Navbar
        activeSection={activeSection}
        onOpenShowreel={openShowreel}
        onOpenCv={() => setCvModalOpen(true)}
      />

      {/* Main Content — Recruiter-Optimized Flow (Work First!) */}
      <main className="opacity-100">
        <Hero onOpenShowreel={openShowreel} onOpenCv={() => setCvModalOpen(true)} />
        <Projects onSelectProject={setSelectedProject} />
        <About onOpenCv={() => setCvModalOpen(true)} />
        <Skills onSelectProject={setSelectedProject} />
        <Contact onOpenCv={() => setCvModalOpen(true)} />
      </main>

      {/* Editorial Studio Footer */}
      <footer className="py-12 border-t border-white/10 bg-[#08090B] text-xs text-white/45">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-xs tracking-[0.22em] font-bold text-white uppercase">
              {PROFILE.fullName}
            </div>
            <p className="font-light text-white/45 mt-1">
              © {new Date().getFullYear()} {PROFILE.fullName} • Alternance BTS Audiovisuel (Paris&apos;Com Sup • 2j/3j).
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={openShowreel}
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-[#FF5555] uppercase tracking-wider text-[11px] font-medium transition-colors cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Showreel 2026</span>
            </button>
            <span className="text-white/15">•</span>
            <a
              href={PROFILE.cvUrl}
              download="CV_Antony_Raimbault.pdf"
              className="inline-flex items-center gap-1.5 text-white/70 hover:text-white uppercase tracking-wider text-[11px] font-medium transition-colors"
            >
              <Download className="w-3 h-3" />
              <span>CV PDF</span>
            </a>
            <span className="text-white/15">•</span>
            <a
              href="#home"
              className="inline-flex items-center gap-1 text-white/70 hover:text-white uppercase tracking-wider text-[11px] font-medium transition-colors"
            >
              <span>Haut de page</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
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
