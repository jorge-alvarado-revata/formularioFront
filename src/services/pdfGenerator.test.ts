// @vitest-environment node
import { renderToBuffer } from '@react-pdf/renderer';
import { describe, expect, it } from 'vitest';
import { buildSctrPdfDocument } from '../components/SctrPdfDocument';
import { BODY_PARTS, INITIAL_SCTR_DATA, SAMPLE_SCTR_DATA } from '../types/sctr';

describe('Generación PDF con @react-pdf/renderer', () => {
  it('genera un PDF válido de exactamente 4 páginas (Copia Paciente y Copia Clínica)', async () => {
    const buffer = await renderToBuffer(buildSctrPdfDocument(SAMPLE_SCTR_DATA));
    const raw = buffer.toString('latin1');

    expect(raw.startsWith('%PDF-')).toBe(true);
    const pageMatches = raw.match(/\/Type\s*\/Page\b/g) || [];
    expect(pageMatches).toHaveLength(4);
    expect(buffer.length).toBeGreaterThan(20000);
  });

  it('genera correctamente el PDF con las 22 partes del cuerpo y sección médica activada', async () => {
    const fullData = {
      ...SAMPLE_SCTR_DATA,
      partesCuerpo: BODY_PARTS.map((p) => p.id),
      incluirSeccionMedica: true,
    };
    const buffer = await renderToBuffer(buildSctrPdfDocument(fullData));
    const raw = buffer.toString('latin1');

    expect(raw.startsWith('%PDF-')).toBe(true);
    const pageMatches = raw.match(/\/Type\s*\/Page\b/g) || [];
    expect(pageMatches).toHaveLength(4);
  });

  it('genera el PDF sin errores incluso cuando el formulario está vacío', async () => {
    const buffer = await renderToBuffer(buildSctrPdfDocument(INITIAL_SCTR_DATA));
    const raw = buffer.toString('latin1');

    expect(raw.startsWith('%PDF-')).toBe(true);
    const pageMatches = raw.match(/\/Type\s*\/Page\b/g) || [];
    expect(pageMatches).toHaveLength(4);
  });
});
