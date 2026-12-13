import React from 'react';
import { CALENDLY_AUDIT_URL } from '../constants';
import { CalendarIcon } from './Icons';

const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={CALENDLY_AUDIT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar auditoría gratuita de 20 minutos en Calendly"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-xl shadow-black/40 border border-cyan-300/40 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
    >
      <CalendarIcon className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">Agendar Auditoría</span>
    </a>
  );
};

export default FloatingWhatsApp;
