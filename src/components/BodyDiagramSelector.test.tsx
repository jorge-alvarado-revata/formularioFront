import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BodyDiagramSelector } from './BodyDiagramSelector';

describe('BodyDiagramSelector', () => {
  it('renderiza la imagen oficial del cuerpo humano y las 22 zonas interactivas', () => {
    render(
      <BodyDiagramSelector selected={[]} onToggle={vi.fn()} onClear={vi.fn()} />
    );

    const img = screen.getByAltText('Diagrama oficial del cuerpo humano La Positiva EPS');
    expect(img).toBeInTheDocument();
    expect(img.getAttribute('src')).toContain('assets/cuerpo_humano_sctr.png');

    expect(screen.getByRole('button', { name: 'Ojos' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dedos (de los pies)' })).toBeInTheDocument();
    expect(screen.getByText('Ninguna seleccionada')).toBeInTheDocument();
  });

  it('ejecuta onToggle al hacer clic en una etiqueta lateral o sobre el diagrama SVG', () => {
    const onToggle = vi.fn();
    render(
      <BodyDiagramSelector selected={[]} onToggle={onToggle} onClear={vi.fn()} />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Antebrazo' }));
    expect(onToggle).toHaveBeenCalledWith('antebrazo');

    const svgTitle = screen.getByText('Tobillo', { selector: 'title' });
    fireEvent.click(svgTitle.parentElement!);
    expect(onToggle).toHaveBeenCalledWith('tobillo');
  });

  it('muestra el resumen y botón limpiar cuando hay zonas marcadas', () => {
    const onClear = vi.fn();
    render(
      <BodyDiagramSelector
        selected={['mano', 'codo']}
        onToggle={vi.fn()}
        onClear={onClear}
      />
    );

    expect(screen.getByText('Mano · Codo')).toBeInTheDocument();
    const clearBtn = screen.getByRole('button', { name: /Limpiar selección \(2\)/i });
    fireEvent.click(clearBtn);
    expect(onClear).toHaveBeenCalledTimes(1);
  });
});
