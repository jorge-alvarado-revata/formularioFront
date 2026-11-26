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
  // Normalized coordinates (0-100) for the interactive SVG diagram
  svgLabelX: number;
  svgLabelY: number;
  svgTargetX: number;
  svgTargetY: number;
  // PDF coordinates on Page 1 (Page 3 adds +3.6 to Y)
  pdfX: number;
  pdfY: number;
  pdfRx: number;
  pdfRy: number;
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
  // Lado Izquierdo (Vista Frontal)
  { id: 'ojos', label: 'Ojos', side: 'left', svgLabelX: 16, svgLabelY: 9, svgTargetX: 33.5, svgTargetY: 11.5, pdfX: 207, pdfY: 320.5, pdfRx: 18, pdfRy: 7 },
  { id: 'orejas', label: 'Orejas', side: 'left', svgLabelX: 16, svgLabelY: 15.5, svgTargetX: 30, svgTargetY: 13.5, pdfX: 204, pdfY: 308.5, pdfRx: 21, pdfRy: 7 },
  { id: 'nariz', label: 'Naríz', side: 'left', svgLabelX: 16, svgLabelY: 22, svgTargetX: 35, svgTargetY: 13.5, pdfX: 206, pdfY: 295.5, pdfRx: 19, pdfRy: 7 },
  { id: 'boca', label: 'Boca', side: 'left', svgLabelX: 16, svgLabelY: 28, svgTargetX: 35, svgTargetY: 15.8, pdfX: 206, pdfY: 284.5, pdfRx: 19, pdfRy: 7 },
  { id: 'brazo', label: 'Brazo', side: 'left', svgLabelX: 16, svgLabelY: 34.5, svgTargetX: 25.5, svgTargetY: 32, pdfX: 205, pdfY: 272.5, pdfRx: 20, pdfRy: 7 },
  { id: 'torax', label: 'Tórax', side: 'left', svgLabelX: 16, svgLabelY: 42, svgTargetX: 35, svgTargetY: 31, pdfX: 205, pdfY: 257.5, pdfRx: 20, pdfRy: 7 },
  { id: 'abdomen', label: 'Abdomen', side: 'left', svgLabelX: 16, svgLabelY: 49.5, svgTargetX: 35, svgTargetY: 40, pdfX: 200, pdfY: 245.5, pdfRx: 25, pdfRy: 7 },
  { id: 'cadera', label: 'Cadera', side: 'left', svgLabelX: 16, svgLabelY: 56.5, svgTargetX: 28.5, svgTargetY: 48, pdfX: 204, pdfY: 233.5, pdfRx: 21, pdfRy: 7 },
  { id: 'pelvis', label: 'Pelvis', side: 'left', svgLabelX: 16, svgLabelY: 63.5, svgTargetX: 35, svgTargetY: 51, pdfX: 205, pdfY: 219.5, pdfRx: 20, pdfRy: 7 },
  { id: 'pierna', label: 'Pierna', side: 'left', svgLabelX: 16, svgLabelY: 75, svgTargetX: 31, svgTargetY: 74, pdfX: 204, pdfY: 197.5, pdfRx: 21, pdfRy: 7 },
  { id: 'pie', label: 'Pie', side: 'left', svgLabelX: 16, svgLabelY: 93, svgTargetX: 30, svgTargetY: 93, pdfX: 208, pdfY: 146.5, pdfRx: 17, pdfRy: 7 },

  // Lado Derecho (Vista Posterior)
  { id: 'cabeza', label: 'Cabeza', side: 'right', svgLabelX: 84, svgLabelY: 10.5, svgTargetX: 65, svgTargetY: 10.5, pdfX: 378, pdfY: 313.5, pdfRx: 21, pdfRy: 7 },
  { id: 'cuello', label: 'Cuello', side: 'right', svgLabelX: 84, svgLabelY: 18, svgTargetX: 65, svgTargetY: 18, pdfX: 377, pdfY: 299.5, pdfRx: 20, pdfRy: 7 },
  { id: 'hombro', label: 'Hombro', side: 'right', svgLabelX: 84, svgLabelY: 25.5, svgTargetX: 73, svgTargetY: 23.5, pdfX: 379, pdfY: 285.5, pdfRx: 22, pdfRy: 7 },
  { id: 'columna', label: 'Columna', side: 'right', svgLabelX: 84, svgLabelY: 32, svgTargetX: 65, svgTargetY: 34, pdfX: 381, pdfY: 275.5, pdfRx: 24, pdfRy: 7 },
  { id: 'antebrazo', label: 'Antebrazo', side: 'right', svgLabelX: 84, svgLabelY: 38.5, svgTargetX: 75.5, svgTargetY: 40, pdfX: 383, pdfY: 265.5, pdfRx: 26, pdfRy: 7 },
  { id: 'codo', label: 'Codo', side: 'right', svgLabelX: 84, svgLabelY: 46, svgTargetX: 74.5, svgTargetY: 35.5, pdfX: 375, pdfY: 249.5, pdfRx: 18, pdfRy: 7 },
  { id: 'mano', label: 'Mano', side: 'right', svgLabelX: 84, svgLabelY: 54.5, svgTargetX: 77, svgTargetY: 49, pdfX: 376, pdfY: 231.5, pdfRx: 19, pdfRy: 7 },
  { id: 'dedosMano', label: 'Dedos (de la mano)', side: 'right', svgLabelX: 84, svgLabelY: 64, svgTargetX: 78, svgTargetY: 53.5, pdfX: 385, pdfY: 207.5, pdfRx: 28, pdfRy: 11 },
  { id: 'muslo', label: 'Muslo', side: 'right', svgLabelX: 84, svgLabelY: 74, svgTargetX: 70, svgTargetY: 60, pdfX: 377, pdfY: 187.5, pdfRx: 20, pdfRy: 7 },
  { id: 'tobillo', label: 'Tobillo', side: 'right', svgLabelX: 84, svgLabelY: 83.5, svgTargetX: 68.5, svgTargetY: 89, pdfX: 378, pdfY: 168.5, pdfRx: 21, pdfRy: 7 },
  { id: 'dedosPies', label: 'Dedos (de los pies)', side: 'right', svgLabelX: 84, svgLabelY: 93, svgTargetX: 70, svgTargetY: 94.5, pdfX: 385, pdfY: 144.5, pdfRx: 28, pdfRy: 11 },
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
