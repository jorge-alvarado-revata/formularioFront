import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { INITIAL_SCTR_DATA } from '../types/sctr';
import { SctrFormSections } from './SctrFormSections';

describe('SctrFormSections', () => {
  it('filtra caracteres no numéricos en el campo RUC', () => {
    const onChange = vi.fn();
    render(
      <SctrFormSections
        data={INITIAL_SCTR_DATA}
        onChange={onChange}
        onPatch={vi.fn()}
        onSaveCompanyPreset={vi.fn()}
        companySavedToast={false}
      />
    );

    const rucInput = screen.getByLabelText(/RUC \(11 dígitos\)/i);
    fireEvent.change(rucInput, { target: { value: '20abc54879' } });
    expect(onChange).toHaveBeenCalledWith('ruc', '2054879');
  });

  it('calcula automáticamente la edad cuando se completa la fecha de nacimiento', () => {
    const onPatch = vi.fn();
    const data = {
      ...INITIAL_SCTR_DATA,
      fechaNacimientoDia: '10',
      fechaNacimientoMes: '01',
    };
    render(
      <SctrFormSections
        data={data}
        onChange={vi.fn()}
        onPatch={onPatch}
        onSaveCompanyPreset={vi.fn()}
        companySavedToast={false}
      />
    );

    const yearInput = screen.getByLabelText('Año de nacimiento');
    fireEvent.change(yearInput, { target: { value: '1990' } });

    expect(onPatch).toHaveBeenCalledWith(
      expect.objectContaining({
        fechaNacimientoAnio: '1990',
        edad: expect.stringMatching(/^\d+$/),
      })
    );
  });

  it('oculta y muestra la sección del médico tratante según el interruptor', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <SctrFormSections
        data={{ ...INITIAL_SCTR_DATA, incluirSeccionMedica: false }}
        onChange={onChange}
        onPatch={vi.fn()}
        onSaveCompanyPreset={vi.fn()}
        companySavedToast={false}
      />
    );

    expect(screen.queryByLabelText(/Nombre del Médico Tratante/i)).not.toBeInTheDocument();

    const switchBtn = screen.getByRole('switch');
    fireEvent.click(switchBtn);
    expect(onChange).toHaveBeenCalledWith('incluirSeccionMedica', true);

    rerender(
      <SctrFormSections
        data={{ ...INITIAL_SCTR_DATA, incluirSeccionMedica: true }}
        onChange={onChange}
        onPatch={vi.fn()}
        onSaveCompanyPreset={vi.fn()}
        companySavedToast={false}
      />
    );

    expect(screen.getByLabelText(/Nombre del Médico Tratante/i)).toBeInTheDocument();
  });

  it('dispara onSaveCompanyPreset al pulsar Guardar empresa', () => {
    const onSave = vi.fn();
    render(
      <SctrFormSections
        data={INITIAL_SCTR_DATA}
        onChange={vi.fn()}
        onPatch={vi.fn()}
        onSaveCompanyPreset={onSave}
        companySavedToast={false}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Guardar empresa/i }));
    expect(onSave).toHaveBeenCalledTimes(1);
  });
});
