import React from 'react';
import { CheckIcon, ShieldCheckIcon } from './Icons';

const steps = [
  {
    step: 'PASO 01',
    title: 'Auditoría Gratuita (20 min)',
    description:
      'Revisamos tu historial, cómo está configurada tu cuenta hoy y dónde se fuga el presupuesto. (No es un curso ni armamos campañas en vivo: es un diagnóstico ejecutivo de tu punto de partida).',
  },
  {
    step: 'PASO 02',
    title: 'Propuesta a Medida',
    description:
      'Con los datos sobre la mesa, te envío un plan de gestión mensual adaptado a lo que tu negocio necesita, sin paquetes enlatados.',
  },
  {
    step: 'PASO 03',
    title: 'Ejecución y Control',
    description:
      'Configuramos, lanzamos y optimizamos tus campañas con reportes claros.',
  },
];

const MethodSection: React.FC = () => {
  return (
    <section
      id="metodo"
      className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs font-medium tracking-wider text-cyan-400 mb-3">
            MÉTODO Y TRANSPARENCIA
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight [text-wrap:balance]">
            Así ordenamos tu pauta paso a paso.
          </h2>
        </div>

        {/* 3 Horizontal Steps connected by cyan line */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {/* Desktop horizontal cyan connector */}
          <div
            className="hidden lg:block absolute top-6 left-6 right-6 h-px bg-gradient-to-r from-cyan-500/70 via-cyan-500/40 to-cyan-500/70 pointer-events-none"
            aria-hidden="true"
          />

          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="relative bento-card rounded-2xl p-6 sm:p-7 flex flex-col gap-3.5"
            >
              <div className="flex items-center gap-3">
                <span className="tabular-metrics w-8 h-8 rounded-lg bg-[#0F172A] border border-cyan-500/50 text-cyan-400 text-xs font-bold flex items-center justify-center shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-mono text-xs font-semibold tracking-wider text-cyan-400">
                  {item.step}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                {item.title}
              </h3>

              <p className="text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Horizontal Transparency Banner */}
        <div className="rounded-2xl border border-cyan-500/35 bg-[#1E293B]/80 px-6 py-5 sm:px-8 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <ShieldCheckIcon className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-base text-white">
              Política de Transparencia
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8 text-sm text-slate-200">
            <div className="flex items-center gap-2.5">
              <CheckIcon className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Las cuentas y los datos siempre quedan a tu nombre.</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckIcon className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Sin contratos de permanencia: te quedás por resultados, no por obligación.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodSection;
