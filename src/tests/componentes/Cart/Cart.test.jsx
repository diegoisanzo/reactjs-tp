// @vitest-environment jsdom
import { useEffect } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Cart } from '../../../componentes/Cart/Cart';
import { CartProvider } from '../../../context/CartProvider';
import { useCart } from '../../../context/useCart';
import { buscarCuponPorCodigo } from '../../../services/cuponServices';

vi.mock('../../../services/cuponServices', () => ({
    buscarCuponPorCodigo: vi.fn(),
}));

const productoMock = {
    id: 'prod-1',
    nombre: 'Mouse Gamer',
    precio: 1000,
    stock: 10,
};

function CartConProductoInicial() {
    const { addToCart } = useCart();

    useEffect(() => {
        addToCart(productoMock, 2);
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
const BOTON_APLICAR = { name: 'Aplicar cupón' };

const aplicarCodigoCupon = (codigo) => {
    const input = screen.getByLabelText('¿Tenés un cupón de descuento?');
    fireEvent.change(input, { target: { value: codigo } });
    fireEvent.click(screen.getByRole('button', BOTON_APLICAR));
};

const expectTotal = (monto) => {
    expect(screen.getByText(`Total a pagar: ${monto}`)).toBeDefined();
};

describe('Cart cupones', () => {
    beforeEach(() => {
        cleanup();
        vi.clearAllMocks();
    });

    it('should apply a valid cupon and discount the cart total', async () => {
        buscarCuponPorCodigo.mockResolvedValue({
            id: 'cup-1',
            codigo: 'DESC10',
            porcentaje: 10,
        });

        renderCart();

        expectTotal(TOTAL_INICIAL);

        aplicarCodigoCupon('desc10');

        await waitFor(() => {
            expect(screen.getByText('DESC10')).toBeDefined();
        });

        expect(buscarCuponPorCodigo).toHaveBeenCalledWith('desc10');
        expect(screen.getByText('Descuento (10 %): -$ 200,00')).toBeDefined();
        expectTotal('$ 1.800,00');
        expect(screen.queryByRole('button', BOTON_APLICAR)).toBeNull();
    });

    it('should show an error message when cupon is not found', async () => {
        buscarCuponPorCodigo.mockResolvedValue(null);

        renderCart();
        aplicarCodigoCupon('NOEXISTE');

        await waitFor(() => {
            expect(screen.getByText('Cupón no encontrado.')).toBeDefined();
        });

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

        fireEvent.click(screen.getByRole('button', { name: 'Quitar cupón ❌️' }));

        expectTotal(TOTAL_INICIAL);
        expect(screen.getByRole('button', BOTON_APLICAR)).toBeDefined();
    });
});
