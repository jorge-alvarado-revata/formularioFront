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

  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const diagramSrc = `${normalizedBase}assets/cuerpo_humano_sctr.png`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-600">
          Haz clic directamente sobre cualquier parte o etiqueta del diagrama original (o en los botones laterales) para marcar con un círculo.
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
        {/* Botones rápidos lado izquierdo */}
        <div className="md:col-span-3 flex flex-row flex-wrap md:flex-col gap-1.5 justify-start md:items-end order-2 md:order-1">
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
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {part.label}
              </button>
            );
          })}
        </div>

        {/* Imagen original del PDF + Overlay SVG sincronizado (252x195) */}
        <div className="md:col-span-6 flex justify-center order-1 md:order-2">
          <div className="relative w-full max-w-[380px] aspect-[252/195] bg-white border border-slate-200 rounded-lg overflow-hidden select-none">
            <img
              src={diagramSrc}
              alt="Diagrama oficial del cuerpo humano La Positiva EPS"
              className="w-full h-full object-fill pointer-events-none block"
              referrerPolicy="no-referrer"
            />
            <svg
              viewBox="0 0 252 195"
              className="absolute inset-0 w-full h-full"
              role="img"
              aria-label="Zonas interactivas del cuerpo humano"
            >
              {BODY_PARTS.map((part) => {
                const isActive = selected.includes(part.id);
                return (
                  <g
                    key={part.id}
                    onClick={() => onToggle(part.id)}
                    className="cursor-pointer group"
                  >
                    <title>{part.label}</title>

                    {/* Área clicable + círculo sobre la etiqueta original */}
                    <ellipse
                      cx={part.labelX}
                      cy={part.labelY}
                      rx={part.labelRx}
                      ry={part.labelRy}
                      className={
                        isActive
                          ? 'fill-red-500/10 stroke-red-600'
                          : 'fill-transparent stroke-transparent group-hover:fill-orange-500/10 group-hover:stroke-orange-500/70'
                      }
                      strokeWidth="1.4"
                    />

                    {/* Área clicable + círculo exacto sobre el punto anatómico del dibujo */}
                    <circle
                      cx={part.dotX}
                      cy={part.dotY}
                      r={isActive ? 5.2 : 5}
                      className={
                        isActive
                          ? 'fill-red-500/20 stroke-red-600'
                          : 'fill-transparent stroke-transparent group-hover:fill-orange-500/15 group-hover:stroke-orange-500/70'
                      }
                      strokeWidth="1.3"
                    />
                    {isActive && (
                      <circle cx={part.dotX} cy={part.dotY} r="1.7" className="fill-red-600" />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Botones rápidos lado derecho */}
        <div className="md:col-span-3 flex flex-row flex-wrap md:flex-col gap-1.5 justify-start md:items-start order-3">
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
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {part.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Resumen textual */}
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
