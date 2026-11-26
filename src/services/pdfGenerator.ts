import { pdf } from '@react-pdf/renderer';
import { buildSctrPdfDocument } from '../components/SctrPdfDocument';
import { SctrFormData } from '../types/sctr';

export async function generateSctrPdfBlob(data: SctrFormData): Promise<Blob> {
  return pdf(buildSctrPdfDocument(data)).toBlob();
}
