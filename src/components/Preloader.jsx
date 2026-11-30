import React, { useState, useEffect } from 'react';
import { PROFILE } from '../data/portfolioData';

const Preloader = ({ onFinish }) => {
  const [frame, setFrame] = useState('00:00:01:04');
  const [phase, setPhase] = useState('loading'); // 'loading' -> 'exit' -> 'done'

  const skipIntro = () => {
    setPhase('exit');
    setTimeout(() => {
      setPhase('done');
      if (onFinish) onFinish();
    }, 550);
  };

  useEffect(() => {
    const frames = [
      '00:00:01:04',
      '00:00:01:12',
      '00:00:01:18',
      '00:00:01:24',
      'PRÊT // 24 FPS',
    ];

    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      if (current < frames.length) {
        setFrame(frames[current]);
      } else {
        clearInterval(interval);
      }
    }, 160);

    const exitTimer = setTimeout(() => {
      setPhase('exit');
    }, 980);

    const finishTimer = setTimeout(() => {
      setPhase('done');
      if (onFinish) onFinish();
    }, 1620);

    return () => {
      clearInterval(interval);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  if (phase === 'done') return null;

  return (
    <div
      onClick={skipIntro}
      className={`fixed inset-0 z-[1000] bg-[#07080A] flex flex-col justify-between p-7 sm:p-12 cursor-pointer transition-transform duration-650 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        phase === 'exit' ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      {/* Top Bar: Film Slate Meta */}
      <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.22em] text-white/45 uppercase">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#E03A3A]" />
          <span className="text-white/75">PORTFOLIO // 24 FPS</span>
        </div>
        <div>
          <span>ALTERNANCE 2026</span>
        </div>
      </div>

      {/* Center: Brand Typography Reveal */}
      <div className="text-center relative my-auto px-4">
        <span className="text-[10px] uppercase font-mono tracking-[0.38em] text-[#FF5555] font-semibold block mb-3">
          PARIS&apos;COM SUP • BTS AUDIOVISUEL
        </span>

        <h1 className="font-serif italic text-4xl sm:text-7xl md:text-8xl text-white tracking-tight leading-none mb-4">
          {PROFILE.fullName.toUpperCase()}
        </h1>

        <p className="text-[11px] sm:text-xs uppercase font-mono tracking-[0.26em] text-white/60 mb-6">
          MONTAGE VIDÉO &amp; MOTION DESIGN
        </p>

        {/* Smooth Red Accent Line */}
        <div className="w-36 sm:w-56 h-[2px] bg-gradient-to-r from-transparent via-[#E03A3A] to-transparent mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent animate-shimmer w-full" />
        </div>
      </div>

      {/* Bottom Bar: Steady Timecode */}
      <div className="flex items-end justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.22em] text-white/45">
        <div>
          <span className="text-white/25 block text-[9px] mb-0.5">TIMECODE</span>
          <span className="text-white/85 tabular-nums">{frame}</span>
        </div>
        <span className="hidden sm:inline text-[9px] text-white/25 uppercase tracking-[0.25em]">
          Cliquer pour passer
        </span>
        <div className="text-right">
          <span className="text-white/25 block text-[9px] mb-0.5">AUDIO SYNC</span>
          <span className="text-[#FF5555]">48 KHZ 24-BIT</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
