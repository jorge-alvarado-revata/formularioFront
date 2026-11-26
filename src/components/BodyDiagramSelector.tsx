import React from 'react';
import { BODY_PARTS, BodyPartId } from '../types/sctr';

interface BodyDiagramSelectorProps {
  selected: BodyPartId[];
  onToggle: (id: BodyPartId) => void;
  onClear: () => void;
}

export const BodyDiagramSelector: React.FC<BodyDiagramSelectorProps> = ({
  selected,
  onToggle,
  onClear,
}) => {
  const leftParts = BODY_PARTS.filter((p) => p.side === 'left');
  const rightParts = BODY_PARTS.filter((p) => p.side === 'right');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-600">
          Haz clic sobre las etiquetas o las zonas del cuerpo para marcar con un círculo en ambas copias del PDF.
        </p>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Limpiar selección ({selected.length})
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-slate-50/70 border border-slate-200 rounded-lg p-4">
        {/* Lista izquierda (Vista Frontal) */}
        <div className="md:col-span-3 flex flex-row flex-wrap md:flex-col gap-1.5 justify-start md:items-end">
          {leftParts.map((part) => {
            const isActive = selected.includes(part.id);
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => onToggle(part.id)}
                aria-pressed={isActive}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? 'border-red-600 text-red-700 bg-red-50 ring-1 ring-red-600/30'
                    : 'border-transparent text-slate-700 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {part.label}
              </button>
            );
          })}
        </div>

        {/* Diagrama Anatómico SVG Central (Frente y Espalda) */}
        <div className="md:col-span-6 flex justify-center">
          <svg
            viewBox="0 0 360 320"
            className="w-full max-w-[340px] h-auto select-none"
            role="img"
            aria-label="Diagrama anatómico interactivo frontal y posterior"
          >
            {/* Etiquetas de vista */}
            <text x="95" y="16" textAnchor="middle" className="fill-slate-400 text-[10px] font-medium">
              Vista frontal
            </text>
            <text x="265" y="16" textAnchor="middle" className="fill-slate-400 text-[10px] font-medium">
              Vista posterior
            </text>

            {/* SILUETA FRONTAL (Izquierda, centro x=95) */}
            <g className="stroke-slate-600 fill-white" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
              {/* Cabeza y cuello */}
              <ellipse cx="95" cy="44" rx="13" ry="16" />
              <path d="M89 59 L89 67 L101 67 L101 59" />
              {/* Rasgos faciales sutiles */}
              <circle cx="90" cy="42" r="1.2" className="fill-slate-500 stroke-none" />
              <circle cx="100" cy="42" r="1.2" className="fill-slate-500 stroke-none" />
              <path d="M95 43 L95 48" strokeWidth="0.9" />
              <path d="M92 52 Q95 54 98 52" strokeWidth="0.9" fill="none" />
              {/* Orejas */}
              <path d="M82 42 Q79 44 82 48" fill="none" />
              <path d="M108 42 Q111 44 108 48" fill="none" />
              {/* Torso, hombros y brazos */}
              <path d="M89 67 L67 74 L58 118 L51 154 L47 168 L53 170 L58 156 L66 122 L73 90 L75 138 L72 162 L118 162 L115 138 L117 90 L124 122 L132 156 L137 170 L143 168 L139 154 L132 118 L123 74 L101 67 Z" />
              {/* Líneas pectorales y abdomen */}
              <path d="M80 96 Q88 100 94 96" fill="none" strokeWidth="0.8" className="stroke-slate-400" />
              <path d="M96 96 Q102 100 110 96" fill="none" strokeWidth="0.8" className="stroke-slate-400" />
              <circle cx="95" cy="130" r="1" className="fill-slate-400 stroke-none" />
              {/* Pelvis / Ropa interior referencia oficial */}
              <path d="M72 162 L73 173 L95 180 L117 173 L118 162 Z" className="fill-slate-100" />
              {/* Piernas y pies */}
              <path d="M73 173 L76 225 L80 282 L75 296 L87 297 L90 282 L94 222 L95 180" />
              <path d="M117 173 L114 225 L110 282 L115 296 L103 297 L100 282 L96 222 L95 180" />
            </g>

            {/* SILUETA POSTERIOR (Derecha, centro x=265) */}
            <g className="stroke-slate-600 fill-white" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
              {/* Cabeza y cabello posterior */}
              <ellipse cx="265" cy="44" rx="13" ry="16" />
              <path d="M253 42 Q265 26 277 42" className="fill-slate-200 stroke-slate-500" strokeWidth="1" />
              <path d="M259 59 L259 67 L271 67 L271 59" />
              {/* Torso, espalda y brazos */}
              <path d="M259 67 L237 74 L228 118 L221 154 L217 168 L223 170 L228 156 L236 122 L243 90 L245 138 L242 162 L288 162 L285 138 L287 90 L294 122 L302 156 L307 170 L313 168 L309 154 L302 118 L293 74 L271 67 Z" />
              {/* Línea columna vertebral */}
              <path d="M265 72 L265 152" fill="none" strokeDasharray="3 3" strokeWidth="0.9" className="stroke-slate-400" />
              {/* Pelvis posterior */}
              <path d="M242 162 L243 174 L265 178 L287 174 L288 162 Z" className="fill-slate-100" />
              {/* Piernas y pies posteriores */}
              <path d="M243 174 L246 225 L250 282 L246 296 L257 297 L260 282 L264 222 L265 178" />
              <path d="M287 174 L284 225 L280 282 L284 296 L273 297 L270 282 L266 222 L265 178" />
            </g>

            {/* Zonas interactivas sobre el cuerpo */}
            {BODY_PARTS.map((part) => {
              const isActive = selected.includes(part.id);
              const cx = (part.svgTargetX / 100) * 360;
              const cy = (part.svgTargetY / 100) * 320;
              return (
                <g
                  key={part.id}
                  onClick={() => onToggle(part.id)}
                  className="cursor-pointer group"
                >
                  <title>{part.label}</title>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isActive ? 9 : 7}
                    className={
                      isActive
                        ? 'fill-red-500/20 stroke-red-600'
                        : 'fill-transparent stroke-transparent group-hover:fill-orange-500/15 group-hover:stroke-orange-500/60'
                    }
                    strokeWidth="1.6"
                  />
                  {isActive && (
                    <circle cx={cx} cy={cy} r="2.8" className="fill-red-600" />
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Lista derecha (Vista Posterior) */}
        <div className="md:col-span-3 flex flex-row flex-wrap md:flex-col gap-1.5 justify-start md:items-start">
          {rightParts.map((part) => {
            const isActive = selected.includes(part.id);
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => onToggle(part.id)}
                aria-pressed={isActive}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap cursor-pointer border text-left ${
                  isActive
                    ? 'border-red-600 text-red-700 bg-red-50 ring-1 ring-red-600/30'
                    : 'border-transparent text-slate-700 hover:border-slate-300 hover:bg-white'
                }`}
              >
                {part.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Resumen textual limpio (sin pills) */}
      <div className="text-xs text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="font-medium text-slate-700">Zonas marcadas:</span>
        {selected.length === 0 ? (
          <span className="text-slate-400">Ninguna seleccionada</span>
        ) : (
          <span>
            {selected
              .map((id) => BODY_PARTS.find((p) => p.id === id)?.label)
              .filter(Boolean)
              .join(' · ')}
          </span>
        )}
      </div>
    </div>
  );
};
