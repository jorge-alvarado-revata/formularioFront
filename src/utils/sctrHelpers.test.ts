import { describe, expect, it } from 'vitest';
import { INITIAL_SCTR_DATA, SAMPLE_SCTR_DATA } from '../types/sctr';
import {
  buildPdfFilename,
  computeAge,
  countRecommendedFields,
  toggleArrayItem,
} from './sctrHelpers';

describe('sctrHelpers', () => {
  describe('toggleArrayItem', () => {
    it('agrega un elemento si no existe sin mutar el arreglo original', () => {
      const original = ['golpes', 'cortes'];
      const result = toggleArrayItem(original, 'caidas');

      expect(result).toEqual(['golpes', 'cortes', 'caidas']);
      expect(original).toEqual(['golpes', 'cortes']);
    });

    it('elimina un elemento si ya existe', () => {
      const original = ['golpes', 'cortes', 'caidas'];
      const result = toggleArrayItem(original, 'cortes');

      expect(result).toEqual(['golpes', 'caidas']);
    });
  });

  describe('computeAge', () => {
    const refDate = new Date(2026, 10, 26); // 26 de noviembre de 2026

    it('calcula la edad exacta cuando ya cumplió años en el año actual', () => {
      expect(computeAge('14', '08', '1991', refDate)).toBe('35');
      expect(computeAge('26', '11', '2000', refDate)).toBe('26');
    });

    it('resta un año cuando todavía no cumple años en el año actual', () => {
      expect(computeAge('27', '11', '1991', refDate)).toBe('34');
      expect(computeAge('15', '12', '1990', refDate)).toBe('35');
    });

    it('retorna null ante fechas incompletas o inválidas', () => {
      expect(computeAge('14', '08', '91', refDate)).toBeNull();
      expect(computeAge('31', '02', '1991', refDate)).toBeNull();
      expect(computeAge('', '08', '1991', refDate)).toBeNull();
      expect(computeAge('10', '05', '1890', refDate)).toBeNull();
    });
  });

  describe('buildPdfFilename', () => {
    it('genera el nombre normalizado en mayúsculas usando DNI y primer apellido', () => {
      expect(buildPdfFilename(SAMPLE_SCTR_DATA)).toBe(
        'SOLICITUD_SCTR_46892310_MENDOZA.PDF'
      );
    });

    it('usa valores por defecto cuando no hay documento ni nombre', () => {
      expect(buildPdfFilename(INITIAL_SCTR_DATA)).toBe(
        'SOLICITUD_SCTR_SCTR_SOLICITUD.PDF'
      );
    });
  });

  describe('countRecommendedFields', () => {
    it('cuenta los campos iniciales por defecto correctamente', () => {
      const res = countRecommendedFields(INITIAL_SCTR_DATA);
      expect(res.totalRecommendedFields).toBe(17);
      expect(res.filledFieldsCount).toBe(1); // tipoSolicitud: 'primera'
    });

    it('cuenta los 17 campos clave completos para SAMPLE_SCTR_DATA', () => {
      const res = countRecommendedFields(SAMPLE_SCTR_DATA);
      expect(res.filledFieldsCount).toBe(17);
      expect(res.totalRecommendedFields).toBe(17);
    });

    it('considera completos los campos de texto "Otros" cuando no hay checkboxes marcados', () => {
      const custom = {
        ...INITIAL_SCTR_DATA,
        tiposAccidente: [],
        tipoAccidenteOtros: 'Deslizamiento',
      };
      const res = countRecommendedFields(custom);
      expect(res.filledFieldsCount).toBe(2);
    });
  });
});
