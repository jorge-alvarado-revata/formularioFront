import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, FileUp, FileDown, RotateCcw, Sparkles } from 'lucide-react';
import { PdfPreviewPane } from './components/PdfPreviewPane';
import { SctrFormSections } from './components/SctrFormSections';
import { generateSctrPdfBlob } from './services/pdfGenerator';
import { INITIAL_SCTR_DATA, SAMPLE_SCTR_DATA, SctrFormData } from './types/sctr';

const DRAFT_STORAGE_KEY = 'sctr_lapositiva_draft_v1';
const COMPANY_STORAGE_KEY = 'sctr_lapositiva_company_v1';

function loadInitialData(): SctrFormData {
  try {
    const savedDraft = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (savedDraft) {
      return { ...INITIAL_SCTR_DATA, ...JSON.parse(savedDraft) };
    }
    const savedCompany = localStorage.getItem(COMPANY_STORAGE_KEY);
    if (savedCompany) {
      return { ...INITIAL_SCTR_DATA, ...JSON.parse(savedCompany) };
    }
  } catch {
    // Ignorar errores de almacenamiento local
  }
  return INITIAL_SCTR_DATA;
}

export default function App() {
  const [formData, setFormData] = useState<SctrFormData>(loadInitialData);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form');
  const [companySavedToast, setCompanySavedToast] = useState<boolean>(false);

  const activeUrlRef = useRef<string | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const handleFieldChange = useCallback(
    <K extends keyof SctrFormData>(key: K, value: SctrFormData[K]) => {
      setFormData((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handlePatch = useCallback((patch: Partial<SctrFormData>) => {
    setFormData((prev) => ({ ...prev, ...patch }));
  }, []);

  // Persistencia local automática del borrador
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // Ignorar si excede cuota (p.ej. imagen muy pesada)
    }
  }, [formData]);

  const rebuildPdf = useCallback(async (dataSnapshot: SctrFormData) => {
    setIsGenerating(true);
    setPdfError(null);
    try {
      const blob = await generateSctrPdfBlob(dataSnapshot);
      const nextUrl = URL.createObjectURL(blob);

      if (activeUrlRef.current) {
        URL.revokeObjectURL(activeUrlRef.current);
      }
      activeUrlRef.current = nextUrl;
      setPdfBlob(blob);
      setPdfUrl(nextUrl);
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : 'No se pudo generar el documento PDF.'
      );
    } finally {
      setIsGenerating(false);
    }
  }, []);

  // Generación en tiempo real con debounce de 350ms
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void rebuildPdf(formData);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [formData, rebuildPdf]);

  useEffect(() => {
    return () => {
      if (activeUrlRef.current) {
        URL.revokeObjectURL(activeUrlRef.current);
      }
    };
  }, []);

  const handleDownloadPdf = useCallback(async () => {
    let blobToDownload = pdfBlob;
    if (!blobToDownload) {
      blobToDownload = await generateSctrPdfBlob(formData);
    }
    const url = URL.createObjectURL(blobToDownload);
    const a = document.createElement('a');
    const cleanDoc = formData.numeroDocumento.replace(/[^a-zA-Z0-9]/g, '') || 'SCTR';
    const cleanName =
      formData.nombresApellidos
        .trim()
        .split(/[\s,]+/)[0]
        ?.replace(/[^a-zA-Z0-9áéíóúñÁÉÍÓÚÑ]/g, '') || 'SOLICITUD';
    a.href = url;
    a.download = `SOLICITUD_SCTR_${cleanDoc}_${cleanName}.pdf`.toUpperCase();
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [pdfBlob, formData]);

  const handleSaveCompanyPreset = () => {
    try {
      const preset = {
        empresa: formData.empresa,
        ruc: formData.ruc,
        correo: formData.correo,
        telefono: formData.telefono,
        firmaEmpresaTexto: formData.firmaEmpresaTexto,
        firmaEmpresaImagen: formData.firmaEmpresaImagen,
      };
      localStorage.setItem(COMPANY_STORAGE_KEY, JSON.stringify(preset));
      setCompanySavedToast(true);
      window.setTimeout(() => setCompanySavedToast(false), 2400);
    } catch {
      // Ignorar si falla localStorage
    }
  };

  const handleLoadSample = () => {
    setFormData(SAMPLE_SCTR_DATA);
  };

  const handleResetForm = () => {
    try {
      const savedCompany = localStorage.getItem(COMPANY_STORAGE_KEY);
      if (savedCompany) {
        setFormData({ ...INITIAL_SCTR_DATA, ...JSON.parse(savedCompany) });
        return;
      }
    } catch {
      // Ignorar
    }
    setFormData(INITIAL_SCTR_DATA);
  };

  const handleExportJson = () => {
    const json = JSON.stringify(formData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SCTR_${formData.numeroDocumento || 'BORRADOR'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        if (typeof reader.result === 'string') {
          const parsed = JSON.parse(reader.result);
          setFormData({ ...INITIAL_SCTR_DATA, ...parsed });
        }
      } catch {
        setPdfError('El archivo JSON seleccionado no tiene un formato válido.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const { filledFieldsCount, totalRecommendedFields } = useMemo(() => {
    const checks = [
      Boolean(formData.tipoSolicitud),
      Boolean(formData.empresa.trim()),
      Boolean(formData.ruc.trim()),
      Boolean(formData.correo.trim()),
      Boolean(formData.telefono.trim()),
      Boolean(formData.nombresApellidos.trim()),
      Boolean(formData.fechaNacimientoDia && formData.fechaNacimientoMes && formData.fechaNacimientoAnio),
      Boolean(formData.numeroDocumento.trim()),
      Boolean(formData.sexo),
      Boolean(formData.cargoPuesto.trim()),
      Boolean(formData.lugarOcurrencia.trim()),
      Boolean(formData.fechaAccidenteDia && formData.fechaAccidenteMes && formData.fechaAccidenteAnio),
      formData.tiposAccidente.length > 0 || Boolean(formData.tipoAccidenteOtros.trim()),
      formData.fuentesLesion.length > 0 || Boolean(formData.fuenteLesionOtros.trim()),
      formData.partesCuerpo.length > 0,
      formData.lesionesSufridas.length > 0 || Boolean(formData.lesionSufridaOtros.trim()),
      Boolean(formData.descripcionAccidente.trim()),
    ];
    return {
      filledFieldsCount: checks.filter(Boolean).length,
      totalRecommendedFields: checks.length,
    };
  }, [formData]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Barra superior: Contrato estricto de 3 zonas */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display"
          >
            SCTR La Positiva
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#sec-empresa"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Empresa
            </a>
            <a
              href="#sec-paciente"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Paciente
            </a>
            <a
              href="#sec-accidente"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Accidente
            </a>
            <a
              href="#sec-cuerpo"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cuerpo
            </a>
            <a
              href="#sec-medico"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Médico
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Descargar PDF
            </button>
          </div>
        </div>
      </header>

      {/* Sub-barra de herramientas de trabajo */}
      <div id="top" className="border-b border-slate-200 bg-white/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 text-balance">
              Solicitud de Atención Médica SCTR
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Completa los datos una sola vez para generar el formato oficial de La Positiva EPS (Copia Paciente y Copia Clínica) directamente en tu navegador.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              Cargar ejemplo
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileUp className="w-3.5 h-3.5 text-slate-500" />
              Importar JSON
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="sr-only"
            />

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-slate-500" />
              Exportar JSON
            </button>

            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-300 hover:text-red-700 hover:border-red-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Limpiar
            </button>
          </div>
        </div>

        {/* Selector móvil Formulario / Vista previa */}
        <div className="lg:hidden max-w-[1440px] mx-auto px-4 sm:px-6 pb-3">
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setMobileTab('form')}
              className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mobileTab === 'form' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Formulario ({filledFieldsCount}/{totalRecommendedFields})
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mobileTab === 'preview' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Vista previa PDF
            </button>
          </div>
        </div>
      </div>

      {/* Área principal de trabajo */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Columna Formulario */}
          <div
            className={`lg:col-span-7 ${
              mobileTab === 'form' ? 'block' : 'hidden lg:block'
            }`}
          >
            <SctrFormSections
              data={formData}
              onChange={handleFieldChange}
              onPatch={handlePatch}
              onSaveCompanyPreset={handleSaveCompanyPreset}
              companySavedToast={companySavedToast}
            />
          </div>

          {/* Columna Visor PDF en tiempo real */}
          <aside
            className={`lg:col-span-5 lg:sticky lg:top-20 ${
              mobileTab === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            <PdfPreviewPane
              pdfUrl={pdfUrl}
              isGenerating={isGenerating}
              error={pdfError}
              onRegenerate={() => void rebuildPdf(formData)}
              onDownload={handleDownloadPdf}
              filledFieldsCount={filledFieldsCount}
              totalRecommendedFields={totalRecommendedFields}
            />
          </aside>
        </div>
      </main>

      {/* Pie de página limpio y discreto */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            La Positiva S.A. Entidad Prestadora de Salud · Formato oficial SCTR
          </span>
          <span>
            Procesamiento 100% local en el navegador · Compatible con alojamiento estático
          </span>
        </div>
      </footer>
    </div>
  );
}
