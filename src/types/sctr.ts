export type TipoSolicitud = 'primera' | 'continuacion' | '';
export type Sexo = 'M' | 'F' | '';
export type TipoDocumento = 'DNI' | 'CE' | 'PASAPORTE';
export type UbicacionAccidente = 'fuera' | 'dentro' | '';
export type PeriodoHora = 'AM' | 'PM' | '';
export type LaborHabitual = 'si' | 'no' | '';

export type TipoAccidenteId =
  | 'golpes'
  | 'cortes'
  | 'caidas'
  | 'contacto'
  | 'quemadura'
  | 'intoxicacion'
  | 'atrapamientos'
  | 'choques'
  | 'sobreesfuerzo'
  | 'atropello'
  | 'exposicion'
  | 'eventos';

export type FuenteLesionId =
  | 'calor'
  | 'madera'
  | 'electricos'
  | 'vidrio'
  | 'quimicos'
  | 'metales'
  | 'herramientaManual'
  | 'escaleras';

export type LesionSufridaId =
  | 'amputacion'
  | 'quemaduras'
  | 'raspaduras'
  | 'fractura'
  | 'contusion'
  | 'laceracion'
  | 'lesionesMultiples'
  | 'luxacion'
  | 'pinchazo'
  | 'electrocucion';

export type IndicaciónMedicaId =
  | 'atencion'
  | 'hospitalizacion'
  | 'ambulatorio'
  | 'alta'
  | 'observacion'
  | 'referencia'
  | 'muerte';

export type BodyPartId =
  | 'ojos'
  | 'orejas'
  | 'nariz'
  | 'boca'
  | 'brazo'
  | 'torax'
  | 'abdomen'
  | 'cadera'
  | 'pelvis'
  | 'pierna'
  | 'pie'
  | 'cabeza'
  | 'cuello'
  | 'hombro'
  | 'columna'
  | 'antebrazo'
  | 'codo'
  | 'mano'
  | 'dedosMano'
  | 'muslo'
  | 'tobillo'
  | 'dedosPies';

export interface BodyPartDefinition {
  id: BodyPartId;
  label: string;
  side: 'left' | 'right';
  // Exact coordinates inside the 252x195 viewBox of public/assets/cuerpo_humano_sctr.png
  dotX: number;
  dotY: number;
  labelX: number;
  labelY: number;
  labelRx: number;
  labelRy: number;
}

export interface SctrFormData {
  // Encabezado / Empresa
  tipoSolicitud: TipoSolicitud;
  empresa: string;
  ruc: string;
  correo: string;
  telefono: string;

  // 1. Datos del Paciente
  nombresApellidos: string;
  fechaNacimientoDia: string;
  fechaNacimientoMes: string;
  fechaNacimientoAnio: string;
  tipoDocumento: TipoDocumento;
  numeroDocumento: string;
  sexo: Sexo;
  edad: string;
  cargoPuesto: string;

  // 2. Detalle del Accidente o Enfermedad Profesional
  lugarOcurrencia: string;
  ubicacionAccidente: UbicacionAccidente;
  fechaAccidenteDia: string;
  fechaAccidenteMes: string;
  fechaAccidenteAnio: string;
  horaAccidente: string;
  periodoHora: PeriodoHora;
  enLaborHabitual: LaborHabitual;
  horasExtras: boolean;

  // 3. Tipo de Accidente
  tiposAccidente: TipoAccidenteId[];
  tipoAccidenteOtros: string;

  // 4. Fuente o Causa de la Lesión
  fuentesLesion: FuenteLesionId[];
  fuenteLesionOtros: string;

  // 5. Partes del Cuerpo Afectadas
  partesCuerpo: BodyPartId[];

  // 6. Lesión o Daño Sufrido
  lesionesSufridas: LesionSufridaId[];
  lesionSufridaOtros: string;

  // 7. Descripción y Firma de Empresa
  descripcionAccidente: string;
  firmaEmpresaTexto: string;
  firmaEmpresaImagen: string | null; // Data URL PNG/JPG

  // Sección Médico Tratante (Opcional)
  incluirSeccionMedica: boolean;
  establecimientoSalud: string;
  fechaAtencionDia: string;
  fechaAtencionMes: string;
  fechaAtencionAnio: string;
  nombreMedico: string;
  cmp: string;
  diagnostico1: string;
  cie10_1: string;
  diagnostico2: string;
  cie10_2: string;
  diagnostico3: string;
  diagnostico4: string;
  indicacionesMedicas: IndicaciónMedicaId[];
  firmaMedicoTexto: string;
  firmaMedicoImagen: string | null; // Data URL PNG/JPG
}

export const TIPO_ACCIDENTE_OPTIONS: { id: TipoAccidenteId; label: string }[] = [
  { id: 'golpes', label: 'Golpes' },
  { id: 'cortes', label: 'Cortes' },
  { id: 'caidas', label: 'Caídas' },
  { id: 'contacto', label: 'Contacto' },
  { id: 'quemadura', label: 'Quemadura' },
  { id: 'intoxicacion', label: 'Intoxicación' },
  { id: 'atrapamientos', label: 'Atrapamientos' },
  { id: 'choques', label: 'Choques' },
  { id: 'sobreesfuerzo', label: 'Sobre Esfuerzo' },
  { id: 'atropello', label: 'Atropello' },
  { id: 'exposicion', label: 'Exposición' },
  { id: 'eventos', label: 'Eventos' },
];

export const FUENTE_LESION_OPTIONS: { id: FuenteLesionId; label: string }[] = [
  { id: 'calor', label: 'Calor' },
  { id: 'madera', label: 'Madera' },
  { id: 'electricos', label: 'Eléctricos' },
  { id: 'vidrio', label: 'Vidrio' },
  { id: 'quimicos', label: 'Químicos' },
  { id: 'metales', label: 'Metales' },
  { id: 'herramientaManual', label: 'Herramienta Manual' },
  { id: 'escaleras', label: 'Escaleras' },
];

export const LESION_SUFRIDA_OPTIONS: { id: LesionSufridaId; label: string }[] = [
  { id: 'amputacion', label: 'Amputación' },
  { id: 'quemaduras', label: 'Quemaduras' },
  { id: 'raspaduras', label: 'Raspaduras' },
  { id: 'fractura', label: 'Fractura' },
  { id: 'contusion', label: 'Contusión' },
  { id: 'laceracion', label: 'Laceración' },
  { id: 'lesionesMultiples', label: 'Lesiones Múltiples' },
  { id: 'luxacion', label: 'Luxación' },
  { id: 'pinchazo', label: 'Pinchazo' },
  { id: 'electrocucion', label: 'Electrocución' },
];

export const INDICACION_MEDICA_OPTIONS: { id: IndicaciónMedicaId; label: string }[] = [
  { id: 'atencion', label: 'Atención' },
  { id: 'hospitalizacion', label: 'Hospitalización' },
  { id: 'ambulatorio', label: 'Ambulatorio' },
  { id: 'alta', label: 'Alta' },
  { id: 'observacion', label: 'Observación' },
  { id: 'referencia', label: 'Referencia' },
  { id: 'muerte', label: 'Muerte' },
];

export const BODY_PARTS: BodyPartDefinition[] = [
  // Lado Izquierdo (Vista Frontal) — coordenadas exactas del PDF oficial (252x195)
  { id: 'ojos', label: 'Ojos', side: 'left', dotX: 82.7, dotY: 19.9, labelX: 39, labelY: 9.5, labelRx: 14, labelRy: 6.2 },
  { id: 'orejas', label: 'Orejas', side: 'left', dotX: 80.6, dotY: 21.8, labelX: 36, labelY: 22.0, labelRx: 17, labelRy: 6.2 },
  { id: 'nariz', label: 'Naríz', side: 'left', dotX: 87.5, dotY: 24.1, labelX: 38, labelY: 35.0, labelRx: 15, labelRy: 6.2 },
  { id: 'boca', label: 'Boca', side: 'left', dotX: 86.7, dotY: 27.0, labelX: 39, labelY: 45.8, labelRx: 15, labelRy: 6.2 },
  { id: 'brazo', label: 'Brazo', side: 'left', dotX: 68.0, dotY: 58.7, labelX: 37, labelY: 57.5, labelRx: 16, labelRy: 6.2 },
  { id: 'torax', label: 'Tórax', side: 'left', dotX: 86.7, dotY: 73.7, labelX: 37, labelY: 72.8, labelRx: 16, labelRy: 6.2 },
  { id: 'abdomen', label: 'Abdomen', side: 'left', dotX: 86.7, dotY: 85.4, labelX: 31, labelY: 84.5, labelRx: 24, labelRy: 6.2 },
  { id: 'cadera', label: 'Cadera', side: 'left', dotX: 76.8, dotY: 97.7, labelX: 36, labelY: 96.8, labelRx: 18, labelRy: 6.2 },
  { id: 'pelvis', label: 'Pelvis', side: 'left', dotX: 88.6, dotY: 97.7, labelX: 37, labelY: 110.8, labelRx: 16, labelRy: 6.2 },
  { id: 'pierna', label: 'Pierna', side: 'left', dotX: 80.7, dotY: 121.4, labelX: 38, labelY: 132.8, labelRx: 17, labelRy: 6.2 },
  { id: 'pie', label: 'Pie', side: 'left', dotX: 81.2, dotY: 184.7, labelX: 40, labelY: 183.8, labelRx: 14, labelRy: 6.2 },

  // Lado Derecho (Vista Posterior) — coordenadas exactas del PDF oficial (252x195)
  { id: 'cabeza', label: 'Cabeza', side: 'right', dotX: 146.0, dotY: 17.4, labelX: 209, labelY: 16.5, labelRx: 19, labelRy: 6.2 },
  { id: 'cuello', label: 'Cuello', side: 'right', dotX: 147.1, dotY: 31.8, labelX: 207, labelY: 30.8, labelRx: 17, labelRy: 6.2 },
  { id: 'hombro', label: 'Hombro', side: 'right', dotX: 162.9, dotY: 45.6, labelX: 211, labelY: 44.5, labelRx: 21, labelRy: 6.2 },
  { id: 'columna', label: 'Columna', side: 'right', dotX: 144.2, dotY: 56.9, labelX: 213, labelY: 54.8, labelRx: 23, labelRy: 6.2 },
  { id: 'antebrazo', label: 'Antebrazo', side: 'right', dotX: 163.2, dotY: 65.7, labelX: 215, labelY: 64.8, labelRx: 25, labelRy: 6.2 },
  { id: 'codo', label: 'Codo', side: 'right', dotX: 164.0, dotY: 81.5, labelX: 205, labelY: 80.8, labelRx: 16, labelRy: 6.2 },
  { id: 'mano', label: 'Mano', side: 'right', dotX: 167.0, dotY: 107.6, labelX: 206, labelY: 98.8, labelRx: 17, labelRy: 6.2 },
  { id: 'dedosMano', label: 'Dedos (de la mano)', side: 'right', dotX: 162.6, dotY: 112.7, labelX: 221, labelY: 125.5, labelRx: 29, labelRy: 11.5 },
  { id: 'muslo', label: 'Muslo', side: 'right', dotX: 152.2, dotY: 124.0, labelX: 207, labelY: 142.8, labelRx: 17, labelRy: 6.2 },
  { id: 'tobillo', label: 'Tobillo', side: 'right', dotX: 149.6, dotY: 177.6, labelX: 207, labelY: 161.5, labelRx: 18, labelRy: 6.2 },
  { id: 'dedosPies', label: 'Dedos (de los pies)', side: 'right', dotX: 153.5, dotY: 184.2, labelX: 221, labelY: 185.5, labelRx: 29, labelRy: 11.5 },
];

export const INITIAL_SCTR_DATA: SctrFormData = {
  tipoSolicitud: 'primera',
  empresa: '',
  ruc: '',
  correo: '',
  telefono: '',

  nombresApellidos: '',
  fechaNacimientoDia: '',
  fechaNacimientoMes: '',
  fechaNacimientoAnio: '',
  tipoDocumento: 'DNI',
  numeroDocumento: '',
  sexo: '',
  edad: '',
  cargoPuesto: '',

  lugarOcurrencia: '',
  ubicacionAccidente: 'dentro',
  fechaAccidenteDia: '',
  fechaAccidenteMes: '',
  fechaAccidenteAnio: '',
  horaAccidente: '',
  periodoHora: 'AM',
  enLaborHabitual: 'si',
  horasExtras: false,

  tiposAccidente: [],
  tipoAccidenteOtros: '',

  fuentesLesion: [],
  fuenteLesionOtros: '',

  partesCuerpo: [],

  lesionesSufridas: [],
  lesionSufridaOtros: '',

  descripcionAccidente: '',
  firmaEmpresaTexto: '',
  firmaEmpresaImagen: null,

  incluirSeccionMedica: false,
  establecimientoSalud: '',
  fechaAtencionDia: '',
  fechaAtencionMes: '',
  fechaAtencionAnio: '',
  nombreMedico: '',
  cmp: '',
  diagnostico1: '',
  cie10_1: '',
  diagnostico2: '',
  cie10_2: '',
  diagnostico3: '',
  diagnostico4: '',
  indicacionesMedicas: [],
  firmaMedicoTexto: '',
  firmaMedicoImagen: null,
};

export const SAMPLE_SCTR_DATA: SctrFormData = {
  tipoSolicitud: 'primera',
  empresa: 'CONSTRUCTORA E INGENIERÍA ANDINA S.A.C.',
  ruc: '20548791234',
  correo: 'sst@ingenieriaandina.pe',
  telefono: '(01) 428-9150',

  nombresApellidos: 'MENDOZA QUISPE, CARLOS ALBERTO',
  fechaNacimientoDia: '14',
  fechaNacimientoMes: '08',
  fechaNacimientoAnio: '1991',
  tipoDocumento: 'DNI',
  numeroDocumento: '46892310',
  sexo: 'M',
  edad: '35',
  cargoPuesto: 'OPERARIO DE ESTRUCTURAS METÁLICAS',

  lugarOcurrencia: 'PLANTA INDUSTRIAL CALLAO - NAVE B',
  ubicacionAccidente: 'dentro',
  fechaAccidenteDia: '26',
  fechaAccidenteMes: '11',
  fechaAccidenteAnio: '2026',
  horaAccidente: '10:35',
  periodoHora: 'AM',
  enLaborHabitual: 'si',
  horasExtras: false,

  tiposAccidente: ['cortes', 'golpes'],
  tipoAccidenteOtros: '',

  fuentesLesion: ['metales', 'herramientaManual'],
  fuenteLesionOtros: '',

  partesCuerpo: ['antebrazo', 'mano', 'dedosMano'],

  lesionesSufridas: ['laceracion', 'contusion'],
  lesionSufridaOtros: '',

  descripcionAccidente:
    'Mientras realizaba el corte y ajuste de una plancha metálica de soporte con esmeril angular, la pieza sufrió un desplazamiento súbito generando un corte superficial y contusión en el antebrazo y mano derecha. Se brindaron primeros auxilios en tópico de planta y se deriva al trabajador para atención médica por SCTR.',
  firmaEmpresaTexto: 'Ing. Patricia Salazar — Jefatura SST',
  firmaEmpresaImagen: null,

  incluirSeccionMedica: false,
  establecimientoSalud: 'CLÍNICA SAN GABRIEL - SAN MIGUEL',
  fechaAtencionDia: '26',
  fechaAtencionMes: '11',
  fechaAtencionAnio: '2026',
  nombreMedico: 'DR. JAVIER ORTIZ VALDERRAMA',
  cmp: '058412',
  diagnostico1: 'HERIDA EN ANTEBRAZO DERECHO',
  cie10_1: 'S51.9',
  diagnostico2: 'CONTUSIÓN DE DEDOS DE LA MANO',
  cie10_2: 'S60.0',
  diagnostico3: '',
  diagnostico4: '',
  indicacionesMedicas: ['atencion', 'ambulatorio'],
  firmaMedicoTexto: '',
  firmaMedicoImagen: null,
};
