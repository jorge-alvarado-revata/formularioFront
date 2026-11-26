import { describe, expect, it } from 'vitest';
import {
  BODY_PARTS,
  FUENTE_LESION_OPTIONS,
  INDICACION_MEDICA_OPTIONS,
  LESION_SUFRIDA_OPTIONS,
  TIPO_ACCIDENTE_OPTIONS,
} from './sctr';

describe('Catálogos y coordenadas del formulario SCTR', () => {
  it('contiene las 22 partes del cuerpo (11 izquierdas y 11 derechas) sin IDs duplicados', () => {
    expect(BODY_PARTS).toHaveLength(22);
    const ids = new Set(BODY_PARTS.map((p) => p.id));
    expect(ids.size).toBe(22);

    expect(BODY_PARTS.filter((p) => p.side === 'left')).toHaveLength(11);
    expect(BODY_PARTS.filter((p) => p.side === 'right')).toHaveLength(11);
  });

  it('mantiene todas las coordenadas anatómicas y de etiquetas dentro del viewBox 252x195', () => {
    for (const part of BODY_PARTS) {
      expect(part.dotX).toBeGreaterThan(0);
      expect(part.dotX).toBeLessThan(252);
      expect(part.dotY).toBeGreaterThan(0);
      expect(part.dotY).toBeLessThan(195);

      expect(part.labelX).toBeGreaterThan(0);
      expect(part.labelX).toBeLessThan(252);
      expect(part.labelY).toBeGreaterThan(0);
      expect(part.labelY).toBeLessThan(195);

      expect(part.labelRx).toBeGreaterThan(0);
      expect(part.labelRy).toBeGreaterThan(0);
    }
  });

  it('mantiene completos los catálogos oficiales de opciones', () => {
    expect(TIPO_ACCIDENTE_OPTIONS).toHaveLength(12);
    expect(FUENTE_LESION_OPTIONS).toHaveLength(8);
    expect(LESION_SUFRIDA_OPTIONS).toHaveLength(10);
    expect(INDICACION_MEDICA_OPTIONS).toHaveLength(7);
  });
});
