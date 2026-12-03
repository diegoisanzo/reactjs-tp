// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";
import { Item } from "../../../componentes/Item/Item";
import { CartProvider } from "../../../context/CartProvider";
import { expectTextoVisible } from "../../helpers/domTestHelper";

// Mocking the useCart hook
vi.mock('../../../context/useCart', () => ({
    useCart: () => ({
        addToCart: vi.fn(),
        getCantidadActual: vi.fn(),
    }),
}));

const renderItem = () => {
    return render(
        <MemoryRouter>
            <CartProvider>
                <Item id={1} nombre="Producto Test" precio={100} stock={5} imagen="imagen.jpg" />
            </CartProvider>
        </MemoryRouter>
    );
};

describe('Item', () => {
    it('should render correctly with props', () => {
        renderItem();

        expectTextoVisible('Producto Test');
        expectTextoVisible('Precio: $ 100,00');
        expectTextoVisible('Stock: 5');
        expect(screen.getByRole('img')
                     .getAttribute('src')
        ).toBe('imagen.jpg');
    });

    it('should increment quantity when +1 button is clicked', () => {
        renderItem();

        fireEvent.click(screen.getByText('+1'));

        expectTextoVisible('Agregar 1 al Carrito');
    });

    it('should decrement quantity down to 0 and not below', () => {
        renderItem();

        fireEvent.click(screen.getByText('+1'));
        fireEvent.click(screen.getByText('-1'));
        expectTextoVisible('Agregar 0 al Carrito');

        fireEvent.click(screen.getByText('-1'));
        expectTextoVisible('Agregar 0 al Carrito');
    });

    it('should toggle favorite status when clicked', () => {
        renderItem();

        fireEvent.click(screen.getByText('☆'));

        expectTextoVisible('⭐');
    });
});