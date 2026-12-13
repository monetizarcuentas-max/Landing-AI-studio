import React, { useState } from 'react';
import PlaceholderBox from './PlaceholderBox';

interface CaseStudy {
  id: string;
  slotNumber: number;
  imageSrc: string;
  imageAlt: string;
  tag: string;
  dimensions: string;
  placeholderDesc: string;
  metric: string;
  detail: string;
}

const cases: CaseStudy[] = [
  {
    id: 'caso-01',
    slotNumber: 2,
    imageSrc: '/assets/aistudio/image_c0372f6d.png',
    imageAlt:
      'Captura del Administrador de Anuncios de Meta (20 nov. al 13 dic.): $47.069,28 invertidos, ROAS de compras de 8,35 y 4 compras en el sitio web',
    tag: 'Caso 01 · Ecommerce / Sitio web · 20 nov. – 13 dic.',
    dimensions: '600×300px (2:1)',
    placeholderDesc:
      '[HUECO #2: Captura real Ads Manager — $47.069,28 invertidos / ROAS 8,35 / 4 compras en sitio web]',
    metric: 'ROAS 8,35x · 4 compras web',
    detail:
      'Con $47.069,28 de importe gastado entre el 20 de noviembre y el 13 de diciembre. Optimización enfocada en compras directas en el sitio web.',
  },
  {
    id: 'caso-02',
    slotNumber: 3,
    imageSrc: '/assets/aistudio/image_98935569.png',
    imageAlt:
      'Captura del Administrador de Anuncios de Meta (1 jun. al 8 jul.): $79.871,35 invertidos, ROAS de compras de 12,92 y 47 inicios de pago en el sitio web',
    tag: 'Caso 02 · Ecommerce / Escala · 1 jun. – 8 jul.',
    dimensions: '600×300px (2:1)',
    placeholderDesc:
      '[HUECO #3: Captura real Ads Manager — $79.871,35 invertidos / ROAS 12,92 / 47 pagos iniciados]',
    metric: 'ROAS 12,92x · 47 pagos iniciados',
    detail:
      'Con $79.871,35 invertidos y 47 inicios de compra registrados en el sitio web. Estructura de conversión con lectura diaria de retorno.',
  },
  {
    id: 'caso-03',
    slotNumber: 4,
    imageSrc: '/assets/aistudio/image_66c93162.png',
    imageAlt:
      'Captura del Administrador de Anuncios de Meta (1 sept. al 30 nov.): 538 conversaciones con mensajes iniciadas a $493,52 cada una con $265.512,92 invertidos',
    tag: 'Caso 03 · Mensajes / Consultas · 1 sept. – 30 nov.',
    dimensions: '600×300px (2:1)',
    placeholderDesc:
      '[HUECO #4: Captura real Ads Manager — 538 conversaciones iniciadas / $493,52 por mensaje / $265.512,92 invertidos]',
    metric: '538 mensajes · $493,52 c/u',
    detail:
      'Con $265.512,92 invertidos del 1 de septiembre al 30 de noviembre. Flujo sostenido de conversaciones calificadas a costo controlado.',
  },
];

const ResultsSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="resultados"
      className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="font-mono text-xs font-medium tracking-wider text-cyan-400 mb-3">
            RESULTADOS REALES DE CUENTAS ACTIVAS HOY
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight [text-wrap:balance] mb-4">
            Resultados reales, no promesas.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Números reales de campañas auditadas y gestionadas actualmente en Argentina. Sin gráficos inventados.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cases.map((item) => (
            <article
              key={item.id}
              className="bento-card rounded-2xl p-5 sm:p-6 flex flex-col gap-5 transition-colors duration-150 hover:border-slate-600"
            >
              {!failedImages[item.id] ? (
                <div className="w-full aspect-[2/1] rounded-xl overflow-hidden border border-slate-700/80 bg-white">
                  <img
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    width={600}
                    height={300}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(item.id)}
                    className="w-full h-full object-contain object-center"
                  />
                </div>
              ) : (
                <PlaceholderBox
                  slotNumber={item.slotNumber}
                  dimensions={item.dimensions}
                  description={item.placeholderDesc}
                  aspectClass="aspect-[2/1]"
                />
              )}

              <div className="flex flex-col gap-2.5">
                <span className="font-mono text-xs text-slate-400">
                  {item.tag}
                </span>

                <h3 className="tabular-metrics text-xl sm:text-2xl font-bold text-cyan-400 tracking-tight">
                  {item.metric}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
