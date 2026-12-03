// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProductoDetalle } from '../../../../componentes/Productos/ProductoDetalle/ProductoDetalle';
import { readProductoPorId } from '../../../../services/productoServices';
import {
    esperarTexto,
    expectTextoAusente,
    expectTextoVisible,
} from '../../../helpers/domTestHelper';
import {
    crearPromesaDiferida,
    silenciarConsoleError,
} from '../../../helpers/mockTestHelper';

vi.mock('../../../../services/productoServices', () => ({
    readProductoPorId: vi.fn(),
}));

const renderDetalle = (id = 'prod-1') =>
    render(
        <MemoryRouter initialEntries={[`/productos/${id}`]}>
            <Routes>
                <Route path="/productos/:id" element={<ProductoDetalle />} />
            </Routes>
        </MemoryRouter>
    );

describe('ProductoDetalle', () => {
    it('should show loading state and then render product details', async () => {
        const diferida = crearPromesaDiferida();
        readProductoPorId.mockReturnValueOnce(diferida.promise);

        renderDetalle('prod-1');

        expectTextoVisible('Cargando detalle del producto...');

        diferida.resolve({
            id: 'prod-1',
            nombre: 'Cuadro Sur',
            precio: 25000,
            descripcion: 'Obra original',
            imagen: 'https://example.com/cuadro.jpg',
            tecnica: 'Óleo',
            medidas: '50x70',
        });

        await esperarTexto('Detalle del Producto: Cuadro Sur');
        expectTextoVisible('Obra original');
        expectTextoVisible('Técnica: Óleo');
        expectTextoVisible('Medidas: 50x70');
        expect(readProductoPorId).toHaveBeenCalledWith('prod-1');
    });

    it('should show not found message when product does not exist', async () => {
        readProductoPorId.mockResolvedValueOnce(null);

        renderDetalle('inexistente');

        await esperarTexto('Producto no encontrado.');
        expectTextoAusente('No se pudo cargar el detalle del producto.');
    });

    it('should show error message when fetching product fails', async () => {
        silenciarConsoleError();
        readProductoPorId.mockRejectedValueOnce(new Error('Fallo de red'));

        renderDetalle('prod-error');

        await esperarTexto('No se pudo cargar el detalle del producto.');
        expectTextoAusente('Producto no encontrado.');
    });
});
