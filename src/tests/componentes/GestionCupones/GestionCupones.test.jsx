// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { GestionCupones } from '../../../componentes/GestionCupones/GestionCupones';

const mockReadCupones = vi.fn();
const mockCrearCupon = vi.fn();
const mockActualizarCupon = vi.fn();
const mockEliminarCupon = vi.fn();
const mockToastError = vi.fn();

vi.mock('react-toastify', () => ({
    toast: {
        error: (...args) => mockToastError(...args),
        success: vi.fn(),
        info: vi.fn(),
        warning: vi.fn(),
    },
}));

vi.mock('../../../services/cuponServices', () => ({
    readCupones: (...args) => mockReadCupones(...args),
    crearCupon: (...args) => mockCrearCupon(...args),
    actualizarCupon: (...args) => mockActualizarCupon(...args),
    eliminarCupon: (...args) => mockEliminarCupon(...args),
}));

describe('GestionCupones', () => {
    let consoleErrorSpy;

    beforeEach(() => {
        cleanup();
        vi.clearAllMocks();
        consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
        consoleErrorSpy.mockRestore();
    });

    it('should show an error toast when creating a coupon fails', async () => {
        mockReadCupones.mockResolvedValueOnce([]);
        mockCrearCupon.mockRejectedValueOnce(new Error('Firestore error'));

        render(<GestionCupones />);

        fireEvent.change(screen.getByLabelText(/Código del cupón/i), {
            target: { value: 'DESC10' },
        });
        fireEvent.change(screen.getByLabelText(/Porcentaje de descuento/i), {
            target: { value: '10' },
        });
        fireEvent.click(screen.getByRole('button', { name: /Guardar Nuevo Cupón/i }));

        await waitFor(() => {
            expect(mockToastError).toHaveBeenCalledWith(
                'Ocurrió un error al guardar el cupón. Intente nuevamente.'
            );
        });
        expect(screen.getByLabelText(/Código del cupón/i).value).toBe('DESC10');
    });

    it('should show an error toast when updating a coupon fails', async () => {
        mockReadCupones.mockResolvedValueOnce([
            { id: 'c1', codigo: 'PROMO20', porcentaje: 20 },
        ]);
        mockActualizarCupon.mockRejectedValueOnce(new Error('Firestore error'));

        render(<GestionCupones />);

        await waitFor(() => {
            expect(screen.getByText(/PROMO20/)).toBeDefined();
        });

        fireEvent.click(screen.getByRole('button', { name: /Editar/i }));
        fireEvent.change(screen.getByLabelText(/Porcentaje de descuento/i), {
            target: { value: '25' },
        });
        fireEvent.click(screen.getByRole('button', { name: /Actualizar Cupón/i }));

        await waitFor(() => {
            expect(mockToastError).toHaveBeenCalledWith(
                'Ocurrió un error al guardar el cupón. Intente nuevamente.'
            );
        });
        expect(screen.getByLabelText(/Código del cupón/i).value).toBe('PROMO20');
    });
});
