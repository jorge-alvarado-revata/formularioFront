import React from 'react';
import { BookmarkCheck, Clock } from 'lucide-react';
import {
  BodyPartId,
  FUENTE_LESION_OPTIONS,
  FuenteLesionId,
  INDICACION_MEDICA_OPTIONS,
  IndicaciónMedicaId,
  LESION_SUFRIDA_OPTIONS,
  LesionSufridaId,
  SctrFormData,
  TIPO_ACCIDENTE_OPTIONS,
  TipoAccidenteId,
} from '../types/sctr';
import { BodyDiagramSelector } from './BodyDiagramSelector';
import { SignatureInput } from './SignatureInput';

interface SctrFormSectionsProps {
  data: SctrFormData;
  onChange: <K extends keyof SctrFormData>(key: K, value: SctrFormData[K]) => void;
  onPatch: (patch: Partial<SctrFormData>) => void;
  onSaveCompanyPreset: () => void;
  companySavedToast: boolean;
}

const inputBase =
  'w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-600 transition-colors';

const monoInputBase = `${inputBase} font-mono tabular-nums`;

function toggleArrayItem<T extends string>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
}

function computeAge(dia: string, mes: string, anio: string): string | null {
  const d = parseInt(dia, 10);
  const m = parseInt(mes, 10);
  const y = parseInt(anio, 10);
  if (isNaN(d) || isNaN(m) || isNaN(y) || anio.length !== 4 || y < 1920 || y > 2030) {
    return null;
  }
  const birth = new Date(y, m - 1, d);
  if (isNaN(birth.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age >= 0 && age <= 120 ? String(age) : null;
}

export const SctrFormSections: React.FC<SctrFormSectionsProps> = ({
  data,
  onChange,
  onPatch,
  onSaveCompanyPreset,
  companySavedToast,
}) => {
  const handleBirthChange = (field: 'fechaNacimientoDia' | 'fechaNacimientoMes' | 'fechaNacimientoAnio', val: string) => {
    const clean = val.replace(/\D/g, '');
    const next = { ...data, [field]: clean };
    const calculated = computeAge(
      next.fechaNacimientoDia,
      next.fechaNacimientoMes,
      next.fechaNacimientoAnio
    );
    if (calculated !== null) {
      onPatch({ [field]: clean, edad: calculated });
    } else {
      onChange(field, clean);
    }
  };

  const setCurrentDateTime = () => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yyyy = String(now.getFullYear());
    const h24 = now.getHours();
    const period = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    const min = String(now.getMinutes()).padStart(2, '0');
    onPatch({
      fechaAccidenteDia: dd,
      fechaAccidenteMes: mm,
      fechaAccidenteAnio: yyyy,
      horaAccidente: `${String(h12).padStart(2, '0')}:${min}`,
      periodoHora: period,
    });
  };

  return (
    <div className="space-y-6">
      {/* SECCIÓN 0: TIPO DE SOLICITUD Y EMPRESA */}
      <section id="sec-empresa" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Datos de la Empresa y Tipo de Atención
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Para ser llenado por la empresa · Campos obligatorios
            </p>
          </div>
          <button
            type="button"
            onClick={onSaveCompanyPreset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookmarkCheck className="w-3.5 h-3.5 text-orange-600" />
            {companySavedToast ? 'Empresa guardada' : 'Guardar empresa'}
          </button>
        </div>

        {/* Tipo de atención */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">Tipo de solicitud</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onChange('tipoSolicitud', 'primera')}
              className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between ${
                data.tipoSolicitud === 'primera'
                  ? 'border-orange-600 bg-orange-50/70 text-slate-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Primera Atención</span>
              <span
                className={`w-4 h-4 rounded-sm border flex items-center justify-center text-[11px] font-bold ${
                  data.tipoSolicitud === 'primera'
                    ? 'border-orange-600 bg-orange-600 text-white'
                    : 'border-slate-300'
                }`}
              >
                {data.tipoSolicitud === 'primera' ? 'X' : ''}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChange('tipoSolicitud', 'continuacion')}
              className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border text-left transition-colors cursor-pointer flex items-center justify-between ${
                data.tipoSolicitud === 'continuacion'
                  ? 'border-orange-600 bg-orange-50/70 text-slate-900'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Continuación de Tratamiento</span>
              <span
                className={`w-4 h-4 rounded-sm border flex items-center justify-center text-[11px] font-bold ${
                  data.tipoSolicitud === 'continuacion'
                    ? 'border-orange-600 bg-orange-600 text-white'
                    : 'border-slate-300'
                }`}
              >
                {data.tipoSolicitud === 'continuacion' ? 'X' : ''}
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-12">
            <label htmlFor="empresa" className="block text-xs font-medium text-slate-700 mb-1">
              Razón Social / Empresa
            </label>
            <input
              id="empresa"
              type="text"
              value={data.empresa}
              onChange={(e) => onChange('empresa', e.target.value)}
              placeholder="Ej. CONSTRUCTORA E INGENIERÍA ANDINA S.A.C."
              className={inputBase}
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="ruc" className="block text-xs font-medium text-slate-700 mb-1">
              RUC (11 dígitos)
            </label>
            <input
              id="ruc"
              type="text"
              inputMode="numeric"
              maxLength={11}
              value={data.ruc}
              onChange={(e) => onChange('ruc', e.target.value.replace(/\D/g, ''))}
              placeholder="20123456789"
              className={monoInputBase}
            />
          </div>

          <div className="sm:col-span-5">
            <label htmlFor="correo" className="block text-xs font-medium text-slate-700 mb-1">
              Correo Electrónico
            </label>
            <input
              id="correo"
              type="email"
              value={data.correo}
              onChange={(e) => onChange('correo', e.target.value)}
              placeholder="sst@empresa.com.pe"
              className={inputBase}
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="telefono" className="block text-xs font-medium text-slate-700 mb-1">
              Teléfono
            </label>
            <input
              id="telefono"
              type="tel"
              value={data.telefono}
              onChange={(e) => onChange('telefono', e.target.value)}
              placeholder="(01) 428-9150"
              className={monoInputBase}
            />
          </div>
        </div>
      </section>

      {/* SECCIÓN 1: DATOS DEL PACIENTE */}
      <section id="sec-paciente" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">1. Datos del Paciente</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-8">
            <label htmlFor="nombresApellidos" className="block text-xs font-medium text-slate-700 mb-1">
              Nombres y Apellidos
            </label>
            <input
              id="nombresApellidos"
              type="text"
              value={data.nombresApellidos}
              onChange={(e) => onChange('nombresApellidos', e.target.value)}
              placeholder="Apellidos y Nombres completos del trabajador"
              className={inputBase}
            />
          </div>

          <div className="sm:col-span-4">
            <span className="block text-xs font-medium text-slate-700 mb-1">
              Fecha de Nacimiento
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                aria-label="Día de nacimiento"
                placeholder="DD"
                value={data.fechaNacimientoDia}
                onChange={(e) => handleBirthChange('fechaNacimientoDia', e.target.value)}
                className={`${monoInputBase} text-center px-1.5`}
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                aria-label="Mes de nacimiento"
                placeholder="MM"
                value={data.fechaNacimientoMes}
                onChange={(e) => handleBirthChange('fechaNacimientoMes', e.target.value)}
                className={`${monoInputBase} text-center px-1.5`}
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                aria-label="Año de nacimiento"
                placeholder="AAAA"
                value={data.fechaNacimientoAnio}
                onChange={(e) => handleBirthChange('fechaNacimientoAnio', e.target.value)}
                className={`${monoInputBase} text-center px-1.5`}
              />
            </div>
          </div>

          <div className="sm:col-span-5">
            <label htmlFor="numeroDocumento" className="block text-xs font-medium text-slate-700 mb-1">
              Tipo y N° de Documento
            </label>
            <div className="flex gap-2">
              <select
                aria-label="Tipo de documento"
                value={data.tipoDocumento}
                onChange={(e) =>
                  onChange('tipoDocumento', e.target.value as SctrFormData['tipoDocumento'])
                }
                className="px-2.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-600"
              >
                <option value="DNI">DNI</option>
                <option value="CE">CE</option>
                <option value="PASAPORTE">PAS</option>
              </select>
              <input
                id="numeroDocumento"
                type="text"
                maxLength={15}
                value={data.numeroDocumento}
                onChange={(e) => onChange('numeroDocumento', e.target.value)}
                placeholder="N° documento"
                className={monoInputBase}
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <span className="block text-xs font-medium text-slate-700 mb-1">Sexo</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(['M', 'F'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChange('sexo', s)}
                  className={`py-2 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
                    data.sexo === s
                      ? 'border-orange-600 bg-orange-50 text-orange-800'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="edad" className="block text-xs font-medium text-slate-700 mb-1">
              Edad
            </label>
            <input
              id="edad"
              type="text"
              inputMode="numeric"
              maxLength={3}
              value={data.edad}
              onChange={(e) => onChange('edad', e.target.value.replace(/\D/g, ''))}
              placeholder="Años"
              className={monoInputBase}
            />
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="cargoPuesto" className="block text-xs font-medium text-slate-700 mb-1">
              Cargo o Puesto
            </label>
            <input
              id="cargoPuesto"
              type="text"
              value={data.cargoPuesto}
              onChange={(e) => onChange('cargoPuesto', e.target.value)}
              placeholder="Puesto laboral"
              className={inputBase}
            />
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: DETALLE DEL ACCIDENTE */}
      <section id="sec-accidente" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">
            2. Detalle del Accidente o Enfermedad Profesional
          </h2>
          <button
            type="button"
            onClick={setCurrentDateTime}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-700 hover:text-orange-800 cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5" />
            Usar fecha y hora actual
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-6">
            <label htmlFor="lugarOcurrencia" className="block text-xs font-medium text-slate-700 mb-1">
              Lugar de Ocurrencia
            </label>
            <input
              id="lugarOcurrencia"
              type="text"
              value={data.lugarOcurrencia}
              onChange={(e) => onChange('lugarOcurrencia', e.target.value)}
              placeholder="Ej. Taller de mantenimiento / Obra"
              className={inputBase}
            />
          </div>

          <div className="sm:col-span-6">
            <span className="block text-xs font-medium text-slate-700 mb-1">Ubicación</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChange('ubicacionAccidente', 'fuera')}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  data.ubicacionAccidente === 'fuera'
                    ? 'border-orange-600 bg-orange-50 text-slate-900'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Fuera de las instalaciones
              </button>
              <button
                type="button"
                onClick={() => onChange('ubicacionAccidente', 'dentro')}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  data.ubicacionAccidente === 'dentro'
                    ? 'border-orange-600 bg-orange-50 text-slate-900'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Dentro las instalaciones
              </button>
            </div>
          </div>

          <div className="sm:col-span-4">
            <span className="block text-xs font-medium text-slate-700 mb-1">
              Fecha de Accidente
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                aria-label="Día del accidente"
                placeholder="DD"
                value={data.fechaAccidenteDia}
                onChange={(e) => onChange('fechaAccidenteDia', e.target.value.replace(/\D/g, ''))}
                className={`${monoInputBase} text-center px-1.5`}
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={2}
                aria-label="Mes del accidente"
                placeholder="MM"
                value={data.fechaAccidenteMes}
                onChange={(e) => onChange('fechaAccidenteMes', e.target.value.replace(/\D/g, ''))}
                className={`${monoInputBase} text-center px-1.5`}
              />
              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                aria-label="Año del accidente"
                placeholder="AAAA"
                value={data.fechaAccidenteAnio}
                onChange={(e) => onChange('fechaAccidenteAnio', e.target.value.replace(/\D/g, ''))}
                className={`${monoInputBase} text-center px-1.5`}
              />
            </div>
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="horaAccidente" className="block text-xs font-medium text-slate-700 mb-1">
              Hora de Accidente
            </label>
            <div className="flex gap-1.5">
              <input
                id="horaAccidente"
                type="text"
                maxLength={5}
                value={data.horaAccidente}
                onChange={(e) => onChange('horaAccidente', e.target.value)}
                placeholder="10:30"
                className={monoInputBase}
              />
              {(['AM', 'PM'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onChange('periodoHora', p)}
                  className={`px-2.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                    data.periodoHora === p
                      ? 'border-orange-600 bg-orange-50 text-orange-800'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-4">
            <span className="block text-xs font-medium text-slate-700 mb-1">
              ¿En la labor habitual?
            </span>
            <div className="flex items-center gap-2">
              <div className="grid grid-cols-2 gap-1.5 flex-1">
                {(['si', 'no'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onChange('enLaborHabitual', opt)}
                    className={`py-2 text-xs font-semibold uppercase rounded-lg border transition-colors cursor-pointer ${
                      data.enLaborHabitual === opt
                        ? 'border-orange-600 bg-orange-50 text-orange-800'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt === 'si' ? 'Sí' : 'No'}
                  </button>
                ))}
              </div>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 cursor-pointer select-none whitespace-nowrap pl-1">
                <input
                  type="checkbox"
                  checked={data.horasExtras}
                  onChange={(e) => onChange('horasExtras', e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                />
                Horas extras
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: TIPO DE ACCIDENTE */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">3. Tipo de Accidente</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TIPO_ACCIDENTE_OPTIONS.map((opt) => {
            const active = data.tiposAccidente.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onChange(
                    'tiposAccidente',
                    toggleArrayItem<TipoAccidenteId>(data.tiposAccidente, opt.id)
                  )
                }
                aria-pressed={active}
                className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'border-orange-600 bg-orange-50 text-slate-900'
                    : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100/70'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                <span
                  className={`w-3.5 h-3.5 shrink-0 rounded-xs border flex items-center justify-center text-[10px] font-bold ${
                    active ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-300 bg-white'
                  }`}
                >
                  {active ? 'X' : ''}
                </span>
              </button>
            );
          })}
        </div>

        <div>
          <label htmlFor="tipoAccidenteOtros" className="block text-xs font-medium text-slate-700 mb-1">
            Otros (especificar)
          </label>
          <input
            id="tipoAccidenteOtros"
            type="text"
            value={data.tipoAccidenteOtros}
            onChange={(e) => onChange('tipoAccidenteOtros', e.target.value)}
            placeholder="Otro tipo de accidente no listado"
            className={inputBase}
          />
        </div>
      </section>

      {/* SECCIÓN 4: FUENTE O CAUSA DE LA LESIÓN */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">4. Fuente o Causa de la Lesión</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {FUENTE_LESION_OPTIONS.map((opt) => {
            const active = data.fuentesLesion.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onChange(
                    'fuentesLesion',
                    toggleArrayItem<FuenteLesionId>(data.fuentesLesion, opt.id)
                  )
                }
                aria-pressed={active}
                className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'border-orange-600 bg-orange-50 text-slate-900'
                    : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100/70'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                <span
                  className={`w-3.5 h-3.5 shrink-0 rounded-xs border flex items-center justify-center text-[10px] font-bold ${
                    active ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-300 bg-white'
                  }`}
                >
                  {active ? 'X' : ''}
                </span>
              </button>
            );
          })}
        </div>

        <div>
          <label htmlFor="fuenteLesionOtros" className="block text-xs font-medium text-slate-700 mb-1">
            Otros (especificar)
          </label>
          <input
            id="fuenteLesionOtros"
            type="text"
            value={data.fuenteLesionOtros}
            onChange={(e) => onChange('fuenteLesionOtros', e.target.value)}
            placeholder="Otra fuente o agente causante"
            className={inputBase}
          />
        </div>
      </section>

      {/* SECCIÓN 5: PARTES DEL CUERPO AFECTADAS */}
      <section id="sec-cuerpo" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">
            5. Partes del Cuerpo Afectadas
          </h2>
        </div>

        <BodyDiagramSelector
          selected={data.partesCuerpo}
          onToggle={(id: BodyPartId) =>
            onChange('partesCuerpo', toggleArrayItem<BodyPartId>(data.partesCuerpo, id))
          }
          onClear={() => onChange('partesCuerpo', [])}
        />
      </section>

      {/* SECCIÓN 6: LESIÓN O DAÑO SUFRIDO */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">6. Lesión o Daño Sufrido</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {LESION_SUFRIDA_OPTIONS.map((opt) => {
            const active = data.lesionesSufridas.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onChange(
                    'lesionesSufridas',
                    toggleArrayItem<LesionSufridaId>(data.lesionesSufridas, opt.id)
                  )
                }
                aria-pressed={active}
                className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'border-orange-600 bg-orange-50 text-slate-900'
                    : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100/70'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                <span
                  className={`w-3.5 h-3.5 shrink-0 rounded-xs border flex items-center justify-center text-[10px] font-bold ${
                    active ? 'border-orange-600 bg-orange-600 text-white' : 'border-slate-300 bg-white'
                  }`}
                >
                  {active ? 'X' : ''}
                </span>
              </button>
            );
          })}
        </div>

        <div>
          <label htmlFor="lesionSufridaOtros" className="block text-xs font-medium text-slate-700 mb-1">
            Otros (especificar)
          </label>
          <input
            id="lesionSufridaOtros"
            type="text"
            value={data.lesionSufridaOtros}
            onChange={(e) => onChange('lesionSufridaOtros', e.target.value)}
            placeholder="Otra lesión observada"
            className={inputBase}
          />
        </div>
      </section>

      {/* SECCIÓN 7: DESCRIPCIÓN Y FIRMA DE LA EMPRESA */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h2 className="text-base font-semibold text-slate-900">
            7. Describir Cómo Ocurrió el Accidente
          </h2>
        </div>

        <div>
          <label htmlFor="descripcionAccidente" className="sr-only">
            Descripción del accidente
          </label>
          <textarea
            id="descripcionAccidente"
            rows={4}
            value={data.descripcionAccidente}
            onChange={(e) => onChange('descripcionAccidente', e.target.value)}
            placeholder="Describe detalladamente la actividad que realizaba el trabajador, cómo ocurrió el evento y las acciones inmediatas tomadas..."
            className={`${inputBase} resize-y leading-relaxed`}
          />
          <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
            Declaración jurada: Al firmar, la empresa certifica que la información proporcionada es verdadera y el trabajador cuenta con cobertura SCTR contratada con La Positiva S.A. EPS.
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <SignatureInput
            label="Firma y Sello de la Empresa"
            textValue={data.firmaEmpresaTexto}
            imageValue={data.firmaEmpresaImagen}
            placeholder="Nombre, cargo o razón social para el recuadro de firma"
            onChangeText={(val) => onChange('firmaEmpresaTexto', val)}
            onChangeImage={(img) => onChange('firmaEmpresaImagen', img)}
          />
        </div>
      </section>

      {/* SECCIÓN MÉDICO TRATANTE (OPCIONAL) */}
      <section id="sec-medico" className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Sección para el Médico Tratante
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Opcional · Déjalo desactivado si la clínica completará estos campos al recibir al paciente
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={data.incluirSeccionMedica}
            onClick={() => onChange('incluirSeccionMedica', !data.incluirSeccionMedica)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              data.incluirSeccionMedica
                ? 'border-orange-600 bg-orange-50 text-orange-800'
                : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {data.incluirSeccionMedica ? 'Incluir datos médicos' : 'Dejar en blanco'}
          </button>
        </div>

        {data.incluirSeccionMedica && (
          <div className="space-y-5 pt-3 border-t border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-8">
                <label htmlFor="establecimientoSalud" className="block text-xs font-medium text-slate-700 mb-1">
                  Nombre del Establecimiento de Salud
                </label>
                <input
                  id="establecimientoSalud"
                  type="text"
                  value={data.establecimientoSalud}
                  onChange={(e) => onChange('establecimientoSalud', e.target.value)}
                  placeholder="Clínica o Centro Médico"
                  className={inputBase}
                />
              </div>

              <div className="sm:col-span-4">
                <span className="block text-xs font-medium text-slate-700 mb-1">
                  Fecha de la Atención
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={2}
                    placeholder="DD"
                    value={data.fechaAtencionDia}
                    onChange={(e) => onChange('fechaAtencionDia', e.target.value.replace(/\D/g, ''))}
                    className={`${monoInputBase} text-center px-1.5`}
                  />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={2}
                    placeholder="MM"
                    value={data.fechaAtencionMes}
                    onChange={(e) => onChange('fechaAtencionMes', e.target.value.replace(/\D/g, ''))}
                    className={`${monoInputBase} text-center px-1.5`}
                  />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    placeholder="AAAA"
                    value={data.fechaAtencionAnio}
                    onChange={(e) => onChange('fechaAtencionAnio', e.target.value.replace(/\D/g, ''))}
                    className={`${monoInputBase} text-center px-1.5`}
                  />
                </div>
              </div>

              <div className="sm:col-span-8">
                <label htmlFor="nombreMedico" className="block text-xs font-medium text-slate-700 mb-1">
                  Nombre del Médico Tratante
                </label>
                <input
                  id="nombreMedico"
                  type="text"
                  value={data.nombreMedico}
                  onChange={(e) => onChange('nombreMedico', e.target.value)}
                  placeholder="Dr. / Dra. Nombres y Apellidos"
                  className={inputBase}
                />
              </div>

              <div className="sm:col-span-4">
                <label htmlFor="cmp" className="block text-xs font-medium text-slate-700 mb-1">
                  CMP
                </label>
                <input
                  id="cmp"
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  value={data.cmp}
                  onChange={(e) => onChange('cmp', e.target.value)}
                  placeholder="N° Colegiatura"
                  className={monoInputBase}
                />
              </div>
            </div>

            {/* Diagnósticos y CIE 10 */}
            <div className="space-y-3">
              <span className="block text-xs font-medium text-slate-700">
                Diagnósticos y Código CIE-10
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    aria-label="Diagnóstico 1"
                    value={data.diagnostico1}
                    onChange={(e) => onChange('diagnostico1', e.target.value)}
                    placeholder="1. Diagnóstico principal"
                    className={inputBase}
                  />
                </div>
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    aria-label="Diagnóstico 3"
                    value={data.diagnostico3}
                    onChange={(e) => onChange('diagnostico3', e.target.value)}
                    placeholder="3. Diagnóstico adicional"
                    className={inputBase}
                  />
                </div>
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    aria-label="CIE-10 fila 1"
                    value={data.cie10_1}
                    onChange={(e) => onChange('cie10_1', e.target.value.toUpperCase())}
                    placeholder="CIE-10"
                    className={monoInputBase}
                  />
                </div>

                <div className="sm:col-span-5">
                  <input
                    type="text"
                    aria-label="Diagnóstico 2"
                    value={data.diagnostico2}
                    onChange={(e) => onChange('diagnostico2', e.target.value)}
                    placeholder="2. Diagnóstico secundario"
                    className={inputBase}
                  />
                </div>
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    aria-label="Diagnóstico 4"
                    value={data.diagnostico4}
                    onChange={(e) => onChange('diagnostico4', e.target.value)}
                    placeholder="4. Diagnóstico adicional"
                    className={inputBase}
                  />
                </div>
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    aria-label="CIE-10 fila 2"
                    value={data.cie10_2}
                    onChange={(e) => onChange('cie10_2', e.target.value.toUpperCase())}
                    placeholder="CIE-10"
                    className={monoInputBase}
                  />
                </div>
              </div>
            </div>

            {/* Indicación Médica */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-700">
                Indicación Médica y/o Procedimiento Realizado
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {INDICACION_MEDICA_OPTIONS.map((opt) => {
                  const active = data.indicacionesMedicas.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChange(
                          'indicacionesMedicas',
                          toggleArrayItem<IndicaciónMedicaId>(data.indicacionesMedicas, opt.id)
                        )
                      }
                      aria-pressed={active}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        active
                          ? 'border-orange-600 bg-orange-50 text-slate-900'
                          : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-100/70'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      <span
                        className={`w-3.5 h-3.5 shrink-0 rounded-xs border flex items-center justify-center text-[10px] font-bold ${
                          active
                            ? 'border-orange-600 bg-orange-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {active ? 'X' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <SignatureInput
                label="Firma y Sello del Médico Tratante"
                textValue={data.firmaMedicoTexto}
                imageValue={data.firmaMedicoImagen}
                placeholder="Nombre y CMP del médico tratante"
                onChangeText={(val) => onChange('firmaMedicoTexto', val)}
                onChangeImage={(img) => onChange('firmaMedicoImagen', img)}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
