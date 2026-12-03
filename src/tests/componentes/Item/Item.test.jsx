// @vitest-environment jsdom
import {beforeEach, describe, expect, it, vi} from 'vitest';
import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {MemoryRouter} from "react-router-dom";
import { Item } from "../../../componentes/Item/Item";
import {CartProvider} from "../../../context/CartProvider";

// Mocking the useCart hook
vi.mock('../../../context/useCart', () => ({
    useCart: () => ({
        addToCart: vi.fn(),
        getCantidadActual: vi.fn(),
    }),
}));

// Mocking window.alert to avoid testing errors
window.alert = vi.fn();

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
    beforeEach(() => {
        cleanup();
        vi.clearAllMocks();
    });

    it('should render correctly with props', () => {
        renderItem();

        expect(screen.getByText('Producto Test')).toBeDefined();
        expect(screen.getByText('Precio: $ 100,00')).toBeDefined();
        expect(screen.getByText('Stock: 5')).toBeDefined();
        expect(screen.getByRole('img')
                     .getAttribute('src')
        ).toBe('imagen.jpg');
    });

    it('should increment quantity when +1 button is clicked', () => {
        renderItem();

        fireEvent.click(screen.getByText('+1'));

        expect(screen.getByText('Agregar 1 al Carrito')).toBeDefined();
    });

    it('should toggle favorite status when clicked', () => {
        renderItem();

        fireEvent.click(screen.getByText('☆'));

        expect(screen.getByText('⭐')).toBeDefined();
    });
});