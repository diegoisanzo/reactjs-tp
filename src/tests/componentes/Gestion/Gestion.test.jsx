// @vitest-environment jsdom
import { describe, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { Gestion } from '../../../componentes/Gestion/Gestion';
import {
    esperarTexto,
    expectTextoAusente,
    expectTextoVisible,
} from '../../helpers/domTestHelper';
import { crearPromesaDiferida, silenciarConsoleError } from '../../helpers/mockTestHelper';

const mockReadProductos = vi.fn();

vi.mock('../../../services/productoServices', () => ({
    readProductos: (...args) => mockReadProductos(...args),
    crearProducto: vi.fn(),
    actualizarProducto: vi.fn(),
    eliminarProducto: vi.fn(),
}));

const TEXTO_CARGANDO = 'Cargando productos...';

describe('Gestion', () => {
    it('should show loading state while fetching products and then render the list', async () => {
        const { promise, resolve } = crearPromesaDiferida();
        mockReadProductos.mockImplementation(() => promise);

        render(<Gestion />);

        expectTextoVisible(TEXTO_CARGANDO);

        resolve([
            { id: '1', nombre: 'Remera', precio: 15000, stock: 5, categoria: 'ropa', imagen: '' },
        ]);

        await esperarTexto(/Remera/);
        expectTextoAusente(TEXTO_CARGANDO);
    });

    it('should show error message when fetching products fails', async () => {
        silenciarConsoleError();
        mockReadProductos.mockRejectedValueOnce(new Error('Firestore error'));

        render(<Gestion />);

        await esperarTexto('No se pudieron cargar los productos. Intentá nuevamente.');
        expectTextoAusente(TEXTO_CARGANDO);
    });
});
