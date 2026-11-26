import React, { useRef } from 'react';
import { Download, FileCheck2, Printer, RefreshCw } from 'lucide-react';

interface PdfPreviewPaneProps {
  pdfUrl: string | null;
  isGenerating: boolean;
  error: string | null;
  onRegenerate: () => void;
  onDownload: () => void;
  filledFieldsCount: number;
  totalRecommendedFields: number;
}

export const PdfPreviewPane: React.FC<PdfPreviewPaneProps> = ({
  pdfUrl,
  isGenerating,
  error,
  onRegenerate,
  onDownload,
  filledFieldsCount,
  totalRecommendedFields,
}) => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const handlePrint = () => {
    if (!pdfUrl) return;
    try {
      iframeRef.current?.contentWindow?.focus();
      iframeRef.current?.contentWindow?.print();
    } catch {
      onDownload();
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden lg:h-[calc(100vh-7.5rem)]">
      {/* Cabecera del visor */}
      <div className="px-4 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-orange-600 shrink-0" />
            <span>Vista previa oficial (PDF)</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            4 páginas · Copia Paciente + Copia Clínica · {filledFieldsCount}/{totalRecommendedFields} campos clave
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRegenerate}
            disabled={isGenerating}
            title="Actualizar vista previa"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            Actualizar
          </button>
          <button
            type="button"
            onClick={handlePrint}
            disabled={!pdfUrl || isGenerating}
            title="Imprimir PDF"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Imprimir
          </button>
          <button
            type="button"
            onClick={onDownload}
            disabled={!pdfUrl || isGenerating}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors disabled:opacity-50 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Descargar
          </button>
        </div>
      </div>

      {/* Área del visor PDF */}
      <div className="flex-1 bg-slate-200/60 relative min-h-[520px] lg:min-h-0">
        {error ? (
          <div className="p-6 text-center max-w-md mx-auto mt-12 bg-white border border-red-200 rounded-lg">
            <p className="text-sm font-medium text-red-700">Error al generar el PDF</p>
            <p className="text-xs text-slate-600 mt-1">{error}</p>
            <button
              type="button"
              onClick={onRegenerate}
              className="mt-4 px-3 py-1.5 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-md cursor-pointer"
            >
              Reintentar
            </button>
          </div>
        ) : pdfUrl ? (
          <iframe
            ref={iframeRef}
            src={`${pdfUrl}#toolbar=1&navpanes=0&view=FitH`}
            title="Vista previa PDF Solicitud de Atención Médica SCTR"
            className="w-full h-full border-0"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-xs text-slate-500">
            Generando documento PDF en el navegador...
          </div>
        )}
      </div>
    </div>
  );
};
