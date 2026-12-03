// @vitest-environment jsdom
import { useEffect } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Cart } from '../../../componentes/Cart/Cart';
import { CartProvider } from '../../../context/CartProvider';
import { useCart } from '../../../context/useCart';
import { buscarCuponPorCodigo } from '../../../services/cuponServices';
import {
    clickBoton,
    completarCampo,
    esperarTexto,
    expectTextoVisible,
} from '../../helpers/domTestHelper';

vi.mock('../../../services/cuponServices', () => ({
    buscarCuponPorCodigo: vi.fn(),
}));

function CartConProductoInicial() {
    const { addToCart } = useCart();

    useEffect(() => {
        addToCart({ id: 'prod-1', nombre: 'Mouse Gamer', precio: 1000, stock: 10 }, 2);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return <Cart />;
}

const renderCart = () => {
    return render(
        <MemoryRouter>
            <CartProvider>
                <CartConProductoInicial />
            </CartProvider>
        </MemoryRouter>
    );
};

const TOTAL_INICIAL = '$ 2.000,00';
const BOTON_APLICAR = 'Aplicar cupón';

const aplicarCodigoCupon = (codigo) => {
    completarCampo('¿Tenés un cupón de descuento?', codigo);
    clickBoton(BOTON_APLICAR);
};

const expectTotal = (monto) => {
    expectTextoVisible(`Total a pagar: ${monto}`);
};

describe('Cart cupones', () => {
    it('should apply a valid cupon and discount the cart total', async () => {
        buscarCuponPorCodigo.mockResolvedValue({
            id: 'cup-1',
            codigo: 'DESC10',
            porcentaje: 10,
        });

        renderCart();

        expectTotal(TOTAL_INICIAL);

        aplicarCodigoCupon('desc10');

        await esperarTexto('DESC10');

        expect(buscarCuponPorCodigo).toHaveBeenCalledWith('desc10');
        expectTextoVisible('Descuento (10 %): -$ 200,00');
        expectTotal('$ 1.800,00');
        expect(screen.queryByRole('button', { name: BOTON_APLICAR })).toBeNull();
    });

    it('should show an error message when cupon is not found', async () => {
        buscarCuponPorCodigo.mockResolvedValue(null);

        renderCart();
        aplicarCodigoCupon('NOEXISTE');

        await esperarTexto('Cupón no encontrado.');

        expectTotal(TOTAL_INICIAL);
    });

    it('should remove an applied cupon and restore the original total', async () => {
        buscarCuponPorCodigo.mockResolvedValue({
            id: 'cup-2',
            codigo: 'PROMO25',
            porcentaje: 25,
        });

        renderCart();
        aplicarCodigoCupon('PROMO25');

        await waitFor(() => {
            expectTotal('$ 1.500,00');
        });

        clickBoton('Quitar cupón ❌️');

        expectTotal(TOTAL_INICIAL);
        expect(screen.getByRole('button', { name: BOTON_APLICAR })).toBeDefined();
    });
});
