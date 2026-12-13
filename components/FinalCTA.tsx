import React from 'react';
import { CALENDLY_AUDIT_URL } from '../constants';
import { ArrowRightIcon, CheckIcon } from './Icons';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70">
      <div className="max-w-5xl mx-auto">
        <div className="relative bento-card rounded-2xl p-8 sm:p-12 lg:p-14 text-center overflow-hidden border-cyan-500/30">
          <div
            className="absolute inset-0 bg-gradient-to-br from-[#1E40AF]/20 via-transparent to-cyan-500/10 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center">
            <p className="font-mono text-xs font-medium tracking-wider text-cyan-400 mb-4">
              AUDITORÍA GRATUITA DE 20 MINUTOS
            </p>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-white tracking-tight leading-[1.12] max-w-2xl [text-wrap:balance] mb-5">
              ¿Listo para ordenar tus campañas con métricas reales?
            </h2>

            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl mb-8">
              Elegí día y horario en el calendario para tu diagnóstico gratuito de 20 minutos. Revisamos tu Administrador de Anuncios, detectamos fugas de presupuesto y evaluamos tu potencial de escala.
            </p>

            <a
              href={CALENDLY_AUDIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm sm:text-base font-bold text-slate-950 bg-cyan-500 hover:bg-cyan-400 rounded-xl transition-all duration-150 hover:-translate-y-0.5 shadow-lg shadow-cyan-500/20 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
            >
              <span>Agendar auditoría gratis de 20 min</span>
              <ArrowRightIcon className="w-4 h-4 shrink-0" />
            </a>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                Sin costo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                Sin compromiso de permanencia
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                Reunión directa con Ana
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
