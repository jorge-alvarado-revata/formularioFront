import React, { useEffect, useRef, useState } from 'react';
import { Eraser, PenTool, Type, Upload } from 'lucide-react';

interface SignatureInputProps {
  label: string;
  textValue: string;
  imageValue: string | null;
  placeholder?: string;
  onChangeText: (val: string) => void;
  onChangeImage: (dataUrl: string | null) => void;
}

export const SignatureInput: React.FC<SignatureInputProps> = ({
  label,
  textValue,
  imageValue,
  placeholder = 'Nombre y cargo del firmante',
  onChangeText,
  onChangeImage,
}) => {
  const [mode, setMode] = useState<'draw' | 'upload' | 'text'>(imageValue ? 'draw' : 'draw');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const hasDrawnRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#0f172a';
  }, [mode]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawingRef.current = true;
    hasDrawnRef.current = true;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const canvas = canvasRef.current;
    if (canvas && hasDrawnRef.current) {
      onChangeImage(canvas.toDataURL('image/png'));
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    hasDrawnRef.current = false;
    onChangeImage(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-medium text-slate-800">{label}</span>
        <div className="inline-flex items-center gap-1 p-0.5 bg-slate-100 rounded-md border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('draw')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'draw' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            Dibujar
          </button>
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'upload' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            Subir sello/firma
          </button>
          <button
            type="button"
            onClick={() => {
              onChangeImage(null);
              setMode('text');
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'text' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Type className="w-3.5 h-3.5" />
            Texto
          </button>
        </div>
      </div>

      {mode === 'draw' && (
        <div className="space-y-2">
          <div className="relative bg-white border border-slate-300 rounded-lg overflow-hidden">
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full h-28 touch-none cursor-crosshair block"
            />
            {!imageValue && (
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-slate-400">
                Traza aquí la firma con el mouse o pantalla táctil
              </span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">
              {imageValue ? 'Firma digital lista para incrustar en el PDF' : 'Sin firma digital (opcional)'}
            </span>
            <button
              type="button"
              onClick={clearCanvas}
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <Eraser className="w-3.5 h-3.5" />
              Borrar trazo
            </button>
          </div>
        </div>
      )}

      {mode === 'upload' && (
        <div className="space-y-2">
          <label className="flex flex-col items-center justify-center h-28 border border-dashed border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100/70 transition-colors cursor-pointer px-4 text-center">
            {imageValue ? (
              <img
                src={imageValue}
                alt="Vista previa de firma y sello"
                className="max-h-20 object-contain"
              />
            ) : (
              <>
                <Upload className="w-5 h-5 text-slate-400 mb-1" />
                <span className="text-xs font-medium text-slate-700">
                  Seleccionar imagen PNG o JPG (firma y sello)
                </span>
                <span className="text-[11px] text-slate-500 mt-0.5">
                  Se ajusta automáticamente al recuadro oficial
                </span>
              </>
            )}
            <input
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleFileUpload}
              className="sr-only"
            />
          </label>
          {imageValue && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onChangeImage(null)}
                className="text-xs font-medium text-red-600 hover:text-red-700 cursor-pointer"
              >
                Quitar imagen
              </button>
            </div>
          )}
        </div>
      )}

      {mode === 'text' && (
        <input
          type="text"
          value={textValue}
          onChange={(e) => onChangeText(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-600"
        />
      )}
    </div>
  );
};
