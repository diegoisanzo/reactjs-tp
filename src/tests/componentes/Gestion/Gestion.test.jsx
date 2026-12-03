// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { Gestion } from '../../../componentes/Gestion/Gestion';

const mockReadProductos = vi.fn();

vi.mock('../../../services/productoServices', () => ({
    readProductos: (...args) => mockReadProductos(...args),
    crearProducto: vi.fn(),
    actualizarProducto: vi.fn(),
    eliminarProducto: vi.fn(),
}));

describe('Gestion', () => {
    beforeEach(() => {
        cleanup();
        vi.clearAllMocks();
    });

    it('should show loading state while fetching products and then render the list', async () => {
        let resolveProductos;
        mockReadProductos.mockImplementation(
            () => new Promise((resolve) => {
                resolveProductos = resolve;
            })
        );

        render(<Gestion />);

        expect(screen.getByText('Cargando productos...')).toBeDefined();

        resolveProductos([
            { id: '1', nombre: 'Remera', precio: 15000, stock: 5, categoria: 'ropa', imagen: '' },
        ]);

        await waitFor(() => {
            expect(screen.getByText(/Remera/)).toBeDefined();
        });
        expect(screen.queryByText('Cargando productos...')).toBeNull();
    });

    it('should show error message when fetching products fails', async () => {
        const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
        mockReadProductos.mockRejectedValueOnce(new Error('Firestore error'));

        render(<Gestion />);

        await waitFor(() => {
            expect(
                screen.getByText('No se pudieron cargar los productos. Intentá nuevamente.')
            ).toBeDefined();
        });
        expect(screen.queryByText('Cargando productos...')).toBeNull();
        consoleErrorSpy.mockRestore();
    });
});
