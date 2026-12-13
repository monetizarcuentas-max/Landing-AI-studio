import React from 'react';
import { CALENDLY_AUDIT_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-400">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span className="font-display font-bold text-white tracking-tight">
            SINERGIA DIGITAL
          </span>
          <span className="hidden sm:inline text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-xs text-slate-400">
            sinergiadigital.agency
          </span>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <a
            href="#resultados"
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Resultados
          </a>
          <a
            href="#metodo"
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Método
          </a>
          <a
            href="#sobre-mi"
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            Sobre mí
          </a>
          <a
            href={CALENDLY_AUDIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap"
          >
            Agendar Auditoría
          </a>
        </nav>

        <p className="text-xs text-slate-500 text-center md:text-right">
          © {new Date().getFullYear()} Sinergia Digital. Resultados, no promesas.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
