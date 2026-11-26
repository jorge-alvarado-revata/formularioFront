import { SctrFormData } from '../types/sctr';

export function toggleArrayItem<T extends string>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
}

export function computeAge(
  dia: string,
  mes: string,
  anio: string,
  referenceDate: Date = new Date()
): string | null {
  const d = parseInt(dia, 10);
  const m = parseInt(mes, 10);
  const y = parseInt(anio, 10);
  if (
    isNaN(d) ||
    isNaN(m) ||
    isNaN(y) ||
    anio.length !== 4 ||
    y < 1920 ||
    y > 2030 ||
    m < 1 ||
    m > 12 ||
    d < 1 ||
    d > 31
  ) {
    return null;
  }
  const birth = new Date(y, m - 1, d);
  if (
    isNaN(birth.getTime()) ||
    birth.getFullYear() !== y ||
    birth.getMonth() !== m - 1 ||
    birth.getDate() !== d
  ) {
    return null;
  }
  let age = referenceDate.getFullYear() - birth.getFullYear();
  const monthDiff = referenceDate.getMonth() - birth.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && referenceDate.getDate() < birth.getDate())
  ) {
    age--;
  }
  return age >= 0 && age <= 120 ? String(age) : null;
}

export function buildPdfFilename(data: SctrFormData): string {
  const cleanDoc = data.numeroDocumento.replace(/[^a-zA-Z0-9]/g, '') || 'SCTR';
  const cleanName =
    data.nombresApellidos
      .trim()
      .split(/[\s,]+/)[0]
      ?.replace(/[^a-zA-Z0-9áéíóúñÁÉÍÓÚÑ]/g, '') || 'SOLICITUD';
  return `SOLICITUD_SCTR_${cleanDoc}_${cleanName}.pdf`.toUpperCase();
}

export function countRecommendedFields(data: SctrFormData): {
  filledFieldsCount: number;
  totalRecommendedFields: number;
} {
  const checks = [
    Boolean(data.tipoSolicitud),
    Boolean(data.empresa.trim()),
    Boolean(data.ruc.trim()),
    Boolean(data.correo.trim()),
    Boolean(data.telefono.trim()),
    Boolean(data.nombresApellidos.trim()),
    Boolean(
      data.fechaNacimientoDia &&
        data.fechaNacimientoMes &&
        data.fechaNacimientoAnio
    ),
    Boolean(data.numeroDocumento.trim()),
    Boolean(data.sexo),
    Boolean(data.cargoPuesto.trim()),
    Boolean(data.lugarOcurrencia.trim()),
    Boolean(
      data.fechaAccidenteDia &&
        data.fechaAccidenteMes &&
        data.fechaAccidenteAnio
    ),
    data.tiposAccidente.length > 0 || Boolean(data.tipoAccidenteOtros.trim()),
    data.fuentesLesion.length > 0 || Boolean(data.fuenteLesionOtros.trim()),
    data.partesCuerpo.length > 0,
    data.lesionesSufridas.length > 0 || Boolean(data.lesionSufridaOtros.trim()),
    Boolean(data.descripcionAccidente.trim()),
  ];
  return {
    filledFieldsCount: checks.filter(Boolean).length,
    totalRecommendedFields: checks.length,
  };
}
