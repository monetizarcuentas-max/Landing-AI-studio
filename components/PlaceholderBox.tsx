import React from 'react';
import { CameraIcon } from './Icons';

interface PlaceholderBoxProps {
  slotNumber: number;
  dimensions: string;
  description: string;
  aspectClass?: string;
}

const PlaceholderBox: React.FC<PlaceholderBoxProps> = ({
  slotNumber,
  dimensions,
  description,
  aspectClass = 'aspect-video',
}) => {
  return (
    <div
      className={`relative w-full ${aspectClass} rounded-xl border-2 border-dashed border-cyan-500/60 bg-slate-900/90 p-5 flex flex-col items-center justify-center text-center gap-3 overflow-hidden`}
    >
      <div className="w-11 h-11 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
        <CameraIcon className="w-5 h-5" />
      </div>

      <span className="font-mono text-[11px] font-semibold tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 px-2.5 py-1 rounded-md">
        [ESPACIO PARA FOTO REAL #{slotNumber}]
      </span>

      <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
        {description}
      </p>

      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
        Recomendado: {dimensions}
      </span>
    </div>
  );
};

export default PlaceholderBox;
