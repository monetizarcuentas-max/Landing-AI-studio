import React from 'react';
import { BarChartIcon, CrosshairIcon, SlidersIcon } from './Icons';

const problems = [
  {
    number: '01.',
    title: 'Base técnica rota',
    description:
      'Píxel mal instalado o eventos sin medir. Si Meta no recibe datos reales de compra, te trae curiosos.',
    Icon: CrosshairIcon,
  },
  {
    number: '02.',
    title: 'Métricas de vanidad',
    description:
      'Mirar likes o alcance en lugar de controlar el Costo por Adquisición (CPA) y el retorno real.',
    Icon: BarChartIcon,
  },
  {
    number: '03.',
    title: 'Campañas improvisadas',
    description:
      'Subir presupuesto a ojo o depender del botón "Promocionar" sin testeo ordenado de creativos.',
    Icon: SlidersIcon,
  },
];

const ProblemSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="font-mono text-xs font-medium tracking-wider text-cyan-400 mb-3">
            POR QUÉ SE FRENAN TUS CAMPAÑAS
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight [text-wrap:balance]">
            El problema no es el algoritmo. Es la falta de estructura.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-8 border-t border-slate-800">
          {problems.map(({ number, title, description, Icon }) => (
            <div key={number} className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-3 text-cyan-400">
                <div className="w-10 h-10 rounded-lg bg-[#1E293B]/80 border border-[#334155] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="tabular-metrics text-sm font-semibold text-slate-400">
                  {number}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-white">
                {title}
              </h3>

              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
