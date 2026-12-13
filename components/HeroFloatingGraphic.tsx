import React from 'react';
import { WhatsAppIcon } from './Icons';

const INFINITY_PATH =
  'M 160 90 C 192 52, 218 42, 245 42 C 272 42, 286 64, 286 90 C 286 116, 272 138, 245 138 C 218 138, 192 128, 160 90 C 128 52, 102 42, 75 42 C 48 42, 34 64, 34 90 C 34 116, 48 138, 75 138 C 102 138, 128 128, 160 90 Z';

const HeroFloatingGraphic: React.FC = () => {
  return (
    <div
      className="relative w-full max-w-[540px] mx-auto aspect-square flex items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Ambient radial glow */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-cyan-500/15 via-[#1E40AF]/20 to-emerald-500/10 blur-3xl" />

      {/* Concentric orbital rings */}
      <svg
        viewBox="0 0 440 440"
        className="absolute inset-0 w-full h-full"
        fill="none"
      >
        <circle
          cx="220"
          cy="220"
          r="195"
          stroke="rgba(6, 182, 212, 0.12)"
          strokeWidth="1"
          strokeDasharray="4 6"
          className="origin-center animate-orbit-slow"
        />
        <circle
          cx="220"
          cy="220"
          r="142"
          stroke="rgba(56, 189, 248, 0.16)"
          strokeWidth="1"
        />
        <ellipse
          cx="220"
          cy="220"
          rx="185"
          ry="72"
          transform="rotate(-16 220 220)"
          stroke="rgba(6, 182, 212, 0.22)"
          strokeWidth="1"
        />
      </svg>

      {/* Centerpiece: Glowing Meta Infinity Loop */}
      <div className="relative z-20 w-[62%] animate-float-slow">
        <svg viewBox="0 0 320 180" className="w-full h-auto overflow-visible" fill="none">
          <defs>
            <linearGradient id="meta-inf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <filter id="meta-inf-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Outer aura stroke */}
          <path
            d={INFINITY_PATH}
            stroke="url(#meta-inf-grad)"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.22"
            filter="url(#meta-inf-glow)"
          />

          {/* Main holographic body */}
          <path
            d={INFINITY_PATH}
            stroke="url(#meta-inf-grad)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#meta-inf-glow)"
          />

          {/* Inner bright filament */}
          <path
            d={INFINITY_PATH}
            stroke="#CFFAFE"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="65 675"
            className="animate-infinity-flow"
          />
        </svg>
      </div>

      {/* Floating Element 1 (Top-Left): WhatsApp + Instagram + Mobile Chat */}
      <div className="absolute top-[6%] left-[2%] sm:left-[4%] z-10 flex flex-col gap-2.5 animate-float-medium">
        <div className="flex items-center gap-2.5 pl-6">
          {/* WhatsApp holographic tile */}
          <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/50 backdrop-blur-md flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/15">
            <WhatsAppIcon className="w-5 h-5" />
          </div>
          {/* Instagram holographic tile */}
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-400/45 backdrop-blur-md flex items-center justify-center text-cyan-300 shadow-lg shadow-cyan-500/15">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </div>
        </div>

        {/* Wireframe smartphone chat */}
        <div className="w-28 sm:w-32 rounded-2xl bg-[#0F172A]/85 border border-cyan-400/40 backdrop-blur-md p-2.5 shadow-xl shadow-cyan-950/50 -rotate-6">
          <div className="w-8 h-1 rounded-full bg-cyan-400/40 mx-auto mb-2" />
          <div className="space-y-1.5">
            <div className="h-3.5 w-4/5 rounded-md bg-cyan-500/20 border border-cyan-400/30" />
            <div className="h-3.5 w-3/4 rounded-md bg-emerald-500/20 border border-emerald-400/40 ml-auto" />
            <div className="h-3.5 w-4/5 rounded-md bg-cyan-500/15 border border-cyan-400/25" />
          </div>
        </div>
      </div>

      {/* Floating Element 2 (Top-Right): Translucent Analytics Card */}
      <div
        className="absolute top-[7%] right-[1%] sm:right-[3%] z-10 w-44 sm:w-52 rounded-2xl bg-[#0F172A]/85 border border-cyan-400/45 backdrop-blur-md p-3 shadow-2xl shadow-cyan-950/50 rotate-3 animate-float-reverse"
      >
        <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-cyan-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70" />
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70" />
          <div className="ml-auto h-1.5 w-16 rounded-full bg-cyan-500/25" />
        </div>

        {/* Mini rising curve */}
        <svg viewBox="0 0 160 56" className="w-full h-12 mb-2" fill="none">
          <defs>
            <linearGradient id="mini-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 4 46 L 34 38 L 62 42 L 94 22 L 122 26 L 156 8 L 156 54 L 4 54 Z"
            fill="url(#mini-area)"
          />
          <path
            d="M 4 46 L 34 38 L 62 42 L 94 22 L 122 26 L 156 8"
            stroke="#22D3EE"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="156" cy="8" r="3" fill="#67E8F9" />
        </svg>

        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-5 rounded bg-cyan-500/15 border border-cyan-500/25" />
          <div className="h-5 rounded bg-cyan-500/15 border border-cyan-500/25" />
          <div className="h-5 rounded bg-emerald-500/15 border border-emerald-400/30" />
        </div>
      </div>

      {/* Floating Element 3 (Bottom-Left): Ad Creative Wireframe Card */}
      <div
        className="absolute bottom-[8%] left-[3%] sm:left-[5%] z-10 w-36 sm:w-44 rounded-2xl bg-[#0F172A]/85 border border-cyan-400/40 backdrop-blur-md p-3 shadow-xl shadow-cyan-950/50 -rotate-3 animate-float-reverse"
      >
        <div className="h-14 rounded-lg bg-gradient-to-br from-cyan-500/20 to-[#1E40AF]/25 border border-cyan-400/30 flex items-center justify-center mb-2.5">
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-cyan-300/80" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-4/5 rounded-full bg-cyan-400/35" />
          <div className="h-2 w-3/5 rounded-full bg-slate-600/60" />
        </div>
      </div>

      {/* Floating Element 4 (Bottom-Right): Conversion Funnel & Lead Confirmation */}
      <div className="absolute bottom-[7%] right-[3%] sm:right-[5%] z-10 flex items-end gap-3 animate-float-medium">
        {/* Funnel SVG */}
        <div className="w-24 sm:w-28 rounded-2xl bg-[#0F172A]/80 border border-cyan-400/35 backdrop-blur-md p-3 flex flex-col items-center shadow-xl shadow-cyan-950/50">
          <svg viewBox="0 0 80 68" className="w-16 h-14" fill="none">
            <ellipse cx="40" cy="12" rx="34" ry="7" stroke="#22D3EE" strokeWidth="1.5" fill="rgba(6,182,212,0.18)" />
            <path d="M 11 26 C 11 30, 69 30, 69 26" stroke="#06B6D4" strokeWidth="1.5" />
            <path d="M 21 40 C 21 43, 59 43, 59 40" stroke="#38BDF8" strokeWidth="1.5" />
            <path d="M 30 54 C 30 56, 50 56, 50 54" stroke="#3B82F6" strokeWidth="1.5" />
            <path d="M 6 12 L 30 54 L 30 62 L 50 62 L 50 54 L 74 12" stroke="#22D3EE" strokeWidth="1.5" strokeOpacity="0.65" />
            <circle cx="40" cy="65" r="2.5" fill="#10B981" />
          </svg>
        </div>

        {/* Mini conversion check card */}
        <div className="w-20 sm:w-24 rounded-xl bg-[#0F172A]/85 border border-emerald-400/45 backdrop-blur-md p-2.5 shadow-lg shadow-emerald-950/40 rotate-6">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <div className="h-1.5 w-10 rounded-full bg-emerald-400/50" />
          </div>
          <div className="h-2 w-full rounded-full bg-cyan-400/30 mb-1" />
          <div className="h-2 w-2/3 rounded-full bg-cyan-400/20" />
        </div>
      </div>
    </div>
  );
};

export default HeroFloatingGraphic;
