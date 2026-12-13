import React from 'react';
import { CALENDLY_AUDIT_URL } from '../constants';

const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0F172A]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Wordmark with uploaded logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 font-display text-base sm:text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
        >
          <img
            src="/assets/aistudio/favicon_a338cf28.png"
            alt="Logo Sinergia Digital"
            width={28}
            height={28}
            referrerPolicy="no-referrer"
            className="h-7 w-7 object-contain shrink-0"
          />
          <span>SINERGIA DIGITAL</span>
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <a
            href="#resultados"
            className="hover:text-white hover:underline underline-offset-4 decoration-cyan-500/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
          >
            Resultados
          </a>
          <a
            href="#metodo"
            className="hover:text-white hover:underline underline-offset-4 decoration-cyan-500/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
          >
            Método
          </a>
          <a
            href="#sobre-mi"
            className="hover:text-white hover:underline underline-offset-4 decoration-cyan-500/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
          >
            Sobre mí
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <a
            href={CALENDLY_AUDIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 bg-cyan-500 hover:bg-cyan-400 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
          >
            Agendar Auditoría Gratis
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
