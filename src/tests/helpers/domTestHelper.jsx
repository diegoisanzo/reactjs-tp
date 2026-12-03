import { expect } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

function obtenerCampoPorLabel(label) {
    return screen.getByLabelText(label);
}

function expectPresenciaTexto(texto, presente) {
    if (presente) {
        expect(screen.getByText(texto)).toBeDefined();
        return;
    }
    expect(screen.queryByText(texto)).toBeNull();
}

export const expectTextoVisible = (texto) => expectPresenciaTexto(texto, true);
export const expectTextoAusente = (texto) => expectPresenciaTexto(texto, false);

export async function esperarTexto(texto) {
    await waitFor(() => {
        expectPresenciaTexto(texto, true);
    });
}

export function completarCampo(label, valor) {
    fireEvent.change(obtenerCampoPorLabel(label), { target: { value: valor } });
}

export function expectValorCampo(label, valor) {
    expect(obtenerCampoPorLabel(label).value).toBe(valor);
}

export function clickBoton(nombre) {
    fireEvent.click(screen.getByRole('button', { name: nombre }));
}

export function renderConRutas(rutaInicial, elemento) {
    return render(
        <MemoryRouter initialEntries={[rutaInicial]}>
            <Routes>
                <Route path="/" element={<div>Inicio</div>} />
                <Route path="/login" element={<div>Login</div>} />
                <Route path={rutaInicial} element={elemento} />
            </Routes>
        </MemoryRouter>
    );
}
