import React, { useState } from 'react';
import PlaceholderBox from './PlaceholderBox';

const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="sobre-mi"
      className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bento-card rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (~35%) */}
          <div className="lg:col-span-4">
            {!imgError ? (
              <div className="w-full max-w-[400px] mx-auto aspect-[4/5] rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900">
                <img
                  src="/assets/aistudio/Mantiene_la_imagen_619d4b73_2K_69ce48fd.jpg"
                  alt="Ana, fundadora de Sinergia Digital, trabajando con su laptop"
                  width={400}
                  height={500}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <PlaceholderBox
                slotNumber={5}
                dimensions="400×500px (4:5)"
                description="[HUECO #5: Foto real de Ana trabajando o retrato profesional en escritorio]"
                aspectClass="aspect-[4/5]"
              />
            )}
          </div>

          {/* Right Column (~65%) */}
          <div className="lg:col-span-8 flex flex-col items-start">
            <div className="flex items-center gap-2.5 text-xs font-mono font-medium tracking-wider text-cyan-400 mb-4">
              <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0" aria-hidden="true" />
              <span>FUNDADORA DE SINERGIA DIGITAL</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight [text-wrap:balance] mb-5">
              7 años gestionando pauta real, no teoría.
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mb-8">
              <p>
                Soy Ana, fundadora de Sinergia Digital. Hace 7 años trabajo directamente dentro del Administrador de Anuncios gestionando presupuestos reales para negocios y e-commerce en Argentina.
              </p>
              <p>
                No delego tu cuenta a equipos junior ni armo reportes maquillados con métricas de vanidad. Analizo tus números todos los días para tomar decisiones concretas sobre creativos, audiencias y costo por resultado.
              </p>
            </div>

            <div className="w-full pt-6 border-t border-slate-700/80 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <div className="tabular-metrics text-xl font-bold text-white">
                  +7 años
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Gestión directa en Meta Ads
                </div>
              </div>
              <div>
                <div className="tabular-metrics text-xl font-bold text-white">
                  1 a 1
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Seguimiento directo con Ana
                </div>
              </div>
              <div>
                <div className="tabular-metrics text-xl font-bold text-cyan-400">
                  Sin ataduras
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Cuentas y datos 100% tuyos
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
