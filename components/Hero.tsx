import React from 'react';
import { CALENDLY_AUDIT_URL } from '../constants';
import { ArrowRightIcon, CheckIcon } from './Icons';
import HeroFloatingGraphic from './HeroFloatingGraphic';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-14 pb-20 lg:pt-20 lg:pb-24 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* Left Column (~58%) */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="flex items-center gap-2.5 text-xs font-mono font-medium tracking-wide text-cyan-400 mb-5">
            <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0" aria-hidden="true" />
            <span>7 AÑOS GESTIONANDO CAMPAÑAS REALES EN META ADS</span>
          </div>

          <h1 className="font-display font-extrabold text-white tracking-tight leading-[1.08] text-[clamp(2.25rem,4.2vw,3.75rem)] max-w-2xl [text-wrap:balance] mb-6">
            Dejá de quemar presupuesto en anuncios que no traen ventas.
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl mb-8">
            Ordenamos tu estructura de Meta Ads con métricas reales (CTR, CPA y ROAS) para que cada peso invertido tenga retorno medible. Sin recetas mágicas ni contratos de permanencia.
          </p>

          <div className="flex flex-col items-start gap-3.5">
            <a
              href={CALENDLY_AUDIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-bold text-slate-950 bg-cyan-500 hover:bg-cyan-400 rounded-xl transition-all duration-150 hover:-translate-y-0.5 shadow-lg shadow-cyan-500/20 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
            >
              <span>Agendar auditoría gratis de 20 min</span>
              <ArrowRightIcon className="w-4 h-4 shrink-0" />
            </a>

            <p className="flex items-center gap-2 text-xs sm:text-sm text-slate-400">
              <CheckIcon className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Cuentas activas hoy · Sesión de diagnóstico de 20 min sin costo</span>
            </p>
          </div>
        </div>

        {/* Right Column (~42%): Floating Holographic Animation */}
        <div className="lg:col-span-5">
          <HeroFloatingGraphic />
        </div>
      </div>
    </section>
  );
};

export default Hero;
