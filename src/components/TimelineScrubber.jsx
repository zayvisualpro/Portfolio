import React, { useState, useEffect, useRef } from 'react';
import { TIMELINE_CHAPTERS } from '../data/portfolioData';

const TimelineScrubber = ({ activeSection }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [timecode, setTimecode] = useState('00:00:00:00');
  const [isDragging, setIsDragging] = useState(false);
  const [hoverInfo, setHoverInfo] = useState(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;

      const currentProgress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
      setScrollProgress(currentProgress);

      const totalFrames = Math.floor((currentProgress / 100) * (4 * 60 * 24));
      const mins = String(Math.floor(totalFrames / (60 * 24))).padStart(2, '0');
      const secs = String(Math.floor((totalFrames % (60 * 24)) / 24)).padStart(2, '0');
      const frames = String(totalFrames % 24).padStart(2, '0');
      setTimecode(`00:${mins}:${secs}:${frames}`);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrubToClientX = (clientX, smooth = false) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: ratio * totalHeight,
      behavior: smooth ? 'smooth' : 'auto',
    });
  };

  useEffect(() => {
    if (!isDragging) return;
    const handleMouseMove = (e) => scrubToClientX(e.clientX, false);
    const handleMouseUp = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const jumpToSection = (e, id) => {
    e.stopPropagation();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTrackHover = (e) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const pct = ratio * 100;
    const chapter =
      TIMELINE_CHAPTERS.find((c) => pct >= c.start && pct <= c.start + c.width) ||
      TIMELINE_CHAPTERS[TIMELINE_CHAPTERS.length - 1];
    setHoverInfo({ pct, chapter });
  };

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-8 bg-[#090A0D]/95 backdrop-blur-xl border-b border-white/10 select-none hidden sm:flex items-center justify-between px-5 lg:px-8 font-mono text-[10px] text-white/45"
      role="navigation"
      aria-label="Timeline interactive de navigation"
    >
      {/* Left: NLE Sequence Meta */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="flex items-center gap-1">
          <span className="px-1.5 py-0.5 rounded bg-white/8 text-white/75 font-semibold text-[9px] border border-white/10">
            V1
          </span>
          <span className="px-1.5 py-0.5 rounded bg-white/8 text-white/75 font-semibold text-[9px] border border-white/10">
            A1
          </span>
        </div>
        <span className="text-white/15">|</span>
        <span className="text-[#FF5555] font-semibold tracking-wider">PORTFOLIO_2026</span>
        <span className="hidden xl:inline text-white/25">• 24 FPS • CLIQUEZ OU GLISSEZ</span>
      </div>

      {/* Center: Interactive Scrubbable Timeline Track */}
      <div
        ref={trackRef}
        onMouseDown={(e) => {
          setIsDragging(true);
          scrubToClientX(e.clientX, true);
        }}
        onMouseMove={handleTrackHover}
        onMouseLeave={() => setHoverInfo(null)}
        className="relative flex-1 max-w-2xl mx-6 h-5 bg-[#050608] rounded-md border border-white/10 overflow-visible flex items-center cursor-ew-resize group"
        title="Cliquez sur un plan ou faites glisser la tête de lecture"
      >
        {/* Subtle Frame Ruler Ticks */}
        <div className="absolute inset-0 flex justify-between px-2 opacity-20 pointer-events-none overflow-hidden rounded-md">
          {Array.from({ length: 25 }).map((_, i) => (
            <span
              key={i}
              className={`w-[1px] bg-white ${i % 4 === 0 ? 'h-full' : 'h-1.5'} self-start`}
            />
          ))}
        </div>

        {/* Interactive Labeled Sequence Clips */}
        <div className="absolute inset-y-0.5 left-0.5 right-0.5 flex gap-0.5">
          {TIMELINE_CHAPTERS.map((chapter) => {
            const isActive = activeSection === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={(e) => jumpToSection(e, chapter.id)}
                style={{
                  width: `${chapter.width}%`,
                  backgroundColor: isActive ? `${chapter.color}42` : `${chapter.color}1C`,
                  borderColor: isActive ? `${chapter.color}B0` : `${chapter.color}38`,
                }}
                className="h-full rounded-[3px] border flex items-center justify-center px-1.5 overflow-hidden transition-all duration-200 hover:brightness-125 cursor-pointer"
                title={`Aller à : ${chapter.title}`}
              >
                <span
                  className={`text-[8.5px] tracking-wider font-semibold truncate transition-colors ${
                    isActive ? 'text-white' : 'text-white/60'
                  }`}
                >
                  {chapter.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Hover Ghost Indicator */}
        {hoverInfo && !isDragging && (
          <div
            className="absolute top-0 bottom-0 w-[1px] bg-white/40 pointer-events-none z-10"
            style={{ left: `${hoverInfo.pct}%` }}
          >
            <div className="absolute top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#14171F] border border-white/15 text-[9px] text-white whitespace-nowrap shadow-xl">
              {hoverInfo.chapter.title}
            </div>
          </div>
        )}

        {/* Red Cinema Playhead Needle */}
        <div
          className={`absolute -top-0.5 -bottom-0.5 w-[2px] bg-[#E03A3A] shadow-[0_0_10px_#E03A3A] z-20 pointer-events-none ${
            isDragging ? '' : 'transition-[left] duration-75'
          }`}
          style={{ left: `${scrollProgress}%` }}
        >
          <div className="w-2.5 h-2 -ml-[4px] bg-[#E03A3A] rounded-t-sm clip-playhead" />
        </div>
      </div>

      {/* Right: Live Timecode */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-white/30">TC</span>
        <span className="text-[#EDEDED] font-semibold tracking-[0.14em] text-[11px] tabular-nums">
          {timecode}
        </span>
      </div>
    </div>
  );
};

export default TimelineScrubber;
