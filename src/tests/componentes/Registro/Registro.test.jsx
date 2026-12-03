// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Registro } from '../../../componentes/Registro/Registro';

const mockSignup = vi.fn();

vi.mock('../../../context/useAuth', () => ({
    useAuth: () => ({ signup: mockSignup }),
}));

const renderRegistro = () => {
    return render(
        <MemoryRouter initialEntries={['/registro']}>
            <Routes>
                <Route path="/" element={<div>Inicio</div>} />
                <Route path="/login" element={<div>Login</div>} />
                <Route path="/registro" element={<Registro />} />
            </Routes>
        </MemoryRouter>
    );
};

describe('Registro', () => {
    beforeEach(() => {
        cleanup();
        vi.clearAllMocks();
    });

    it('should disable submit button and prevent duplicate signup calls while loading', async () => {
        let resolveSignup;
        mockSignup.mockImplementation(
            () => new Promise((resolve) => {
                resolveSignup = resolve;
            })
        );

        renderRegistro();

        fireEvent.change(screen.getByLabelText('Correo Electrónico'), {
            target: { value: 'nuevo@test.com' },
        });
        fireEvent.change(screen.getByLabelText('Contraseña'), {
            target: { value: '123456' },
        });

        const button = screen.getByRole('button', { name: 'Registrarse' });
        const form = button.closest('form');

        fireEvent.click(button);

        expect(button.disabled).toBe(true);
        expect(button.textContent).toBe('Registrando...');

        // Intento de segundo envío mientras sigue en curso
        fireEvent.submit(form);
        expect(mockSignup).toHaveBeenCalledTimes(1);

        resolveSignup();

        await waitFor(() => {
            expect(screen.getByText('Inicio')).toBeDefined();
        });
    });

    it('should re-enable submit button and display error message when signup fails', async () => {
        const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
        mockSignup.mockRejectedValueOnce(new Error('weak-password'));

        renderRegistro();

        fireEvent.change(screen.getByLabelText('Correo Electrónico'), {
            target: { value: 'nuevo@test.com' },
        });
        fireEvent.change(screen.getByLabelText('Contraseña'), {
            target: { value: '123' },
        });

        const button = screen.getByRole('button', { name: 'Registrarse' });
        fireEvent.click(button);

        await waitFor(() => {
            expect(
                screen.getByText(
                    'Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.'
                )
            ).toBeDefined();
        });

        expect(button.disabled).toBe(false);
        expect(button.textContent).toBe('Registrarse');
        consoleErrorSpy.mockRestore();
    });
});
