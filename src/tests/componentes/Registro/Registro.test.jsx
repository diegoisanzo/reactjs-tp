// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { Registro } from '../../../componentes/Registro/Registro';
import {
    completarCampo,
    esperarTexto,
    renderConRutas,
} from '../../helpers/domTestHelper';
import { crearPromesaDiferida, silenciarConsoleError } from '../../helpers/mockTestHelper';

const mockSignup = vi.fn();

vi.mock('../../../context/useAuth', () => ({
    useAuth: () => ({ signup: mockSignup }),
}));

const renderRegistro = () => renderConRutas('/registro', <Registro />);

const completarFormularioRegistro = (email, password) => {
    completarCampo('Correo Electrónico', email);
    completarCampo('Contraseña', password);
    return screen.getByRole('button', { name: 'Registrarse' });
};

describe('Registro', () => {
    it('should disable submit button and prevent duplicate signup calls while loading', async () => {
        const { promise, resolve } = crearPromesaDiferida();
        mockSignup.mockImplementation(() => promise);

        renderRegistro();
        const button = completarFormularioRegistro('nuevo@test.com', '123456');
        const form = button.closest('form');

        fireEvent.click(button);

        expect(button.disabled).toBe(true);
        expect(button.textContent).toBe('Registrando...');

        // Intento de segundo envío mientras sigue en curso
        fireEvent.submit(form);
        expect(mockSignup).toHaveBeenCalledTimes(1);

        resolve();

        await esperarTexto('Inicio');
    });

    it('should re-enable submit button and display error message when signup fails', async () => {
        silenciarConsoleError();
        mockSignup.mockRejectedValueOnce(new Error('weak-password'));

        renderRegistro();
        const button = completarFormularioRegistro('nuevo@test.com', '123');
        fireEvent.click(button);

        await esperarTexto(
            'Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.'
        );

        expect(button.disabled).toBe(false);
        expect(button.textContent).toBe('Registrarse');
    });
});
