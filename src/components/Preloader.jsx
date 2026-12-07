import React, { useState, useEffect } from 'react';
import { PROFILE } from '../data/portfolioData';

const Preloader = ({ onFinish }) => {
  const [counter, setCounter] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' -> 'exit' -> 'done'

  const skipIntro = () => {
    setPhase('exit');
    setTimeout(() => {
      setPhase('done');
      if (onFinish) onFinish();
    }, 550);
  };

  useEffect(() => {
    const steps = [14, 38, 64, 88, 100];
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < steps.length) {
        setCounter(steps[idx]);
        idx += 1;
      } else {
        clearInterval(interval);
      }
    }, 150);

    const exitTimer = setTimeout(() => {
      setPhase('exit');
    }, 920);

    const finishTimer = setTimeout(() => {
      setPhase('done');
      if (onFinish) onFinish();
    }, 1580);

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
      className={`fixed inset-0 z-[1000] bg-[#070605] flex flex-col justify-between cursor-pointer transition-transform duration-650 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        phase === 'exit' ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      {/* Top 35mm Perforation Bar */}
      <div className="border-b border-[#F3EDE2]/12 px-6 sm:px-12 py-4 flex items-center justify-between font-mono text-[10px] tracking-[0.26em] text-[#F3EDE2]/55 uppercase">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-[#FF3B1F]" />
          <span>BOBINE N°01 // KODAK 5219</span>
        </div>
        <span className="hidden sm:inline">PARIS&apos;COM SUP — BTS AUDIOVISUEL</span>
        <span className="text-[#FF3B1F] font-semibold">24 FPS</span>
      </div>

      {/* Center Editorial Film Slate */}
      <div className="px-6 sm:px-12 my-auto">
        <div className="max-w-5xl mx-auto border-y border-[#F3EDE2]/15 py-10 sm:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-9">
            <span className="block font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#FF3B1F] mb-3">
              PORTFOLIO POST-PRODUCTION • ALTERNANCE 2026
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-7xl lg:text-8xl tracking-[-0.04em] text-[#F3EDE2] leading-[0.9] uppercase">
              {PROFILE.fullName.split(' ')[0]}
              <br />
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#F3EDE2]/90">
                {PROFILE.fullName.split(' ')[1]}
              </span>
            </h1>
          </div>

          <div className="md:col-span-3 md:text-right font-mono">
            <span className="block text-[10px] uppercase tracking-[0.25em] text-[#F3EDE2]/40 mb-1">
              CHARGEMENT
            </span>
            <span className="text-4xl sm:text-6xl font-bold text-[#FF3B1F] tabular-nums leading-none">
              {String(counter).padStart(2, '0')}
              <span className="text-lg text-[#F3EDE2]/40">%</span>
            </span>
          </div>
        </div>

        {/* Hairline Progress Bar */}
        <div className="max-w-5xl mx-auto mt-4 h-[2px] bg-[#F3EDE2]/10 overflow-hidden">
          <div
            className="h-full bg-[#FF3B1F] transition-[width] duration-200 ease-out"
            style={{ width: `${counter}%` }}
          />
        </div>
      </div>

      {/* Bottom Slate Metadata */}
      <div className="border-t border-[#F3EDE2]/12 px-6 sm:px-12 py-4 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#F3EDE2]/45 uppercase">
        <span>MONTAGE &amp; MOTION DESIGN</span>
        <span className="hidden sm:inline text-[#F3EDE2]/30">CLIQUER POUR PASSER</span>
        <span className="text-[#E5C185]">48 KHZ • 24-BIT</span>
      </div>
    </div>
  );
};

export default Preloader;
