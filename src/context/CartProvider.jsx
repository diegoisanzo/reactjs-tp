import {useState} from "react";
import {CartContext} from "./CartContext";

export const CartProvider = ({ children }) => {
    const byItemProductId = (productId) => {
        return (item) => item.id === productId;
    }

    const [cart, setCart] = useState([]);

    const addToCart = (product, quantity) => {
        if (quantity <= 0) return false;

        const itemInCart = cart.find(byItemProductId(product.id));
        const cantidadActual = itemInCart ? itemInCart.quantity : 0;

        if (cantidadActual + quantity > product.stock) {
            return false;
        }

        if (itemInCart) {
            const updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, quantity: cantidadActual + quantity }
                    : item
            );
            setCart(updatedCart);
        } else {
            setCart(prevCart => [...prevCart, { ...product, quantity }]);
        }

        return true;
    };

    const clearCart = () => setCart([]);

    const getCantidadActual = (productId) => {
        const item = cart.find(byItemProductId(productId));
        return item ? item.quantity : 0;
    };

    const removeItem = (productId) => {
        const updatedCart = cart.filter(item => item.id !== productId);
        setCart(updatedCart);
    };

    const isInCart = (productId) => {
        return cart.some(byItemProductId(productId));
    };

    const getCartQuantity = () => cart.reduce((acc, item) => acc + item.quantity, 0);

    const getCartTotal = () => cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);

    return (
        <CartContext.Provider value={
          {
              cart,
              addToCart,
              clearCart,
              getCantidadActual,
              removeItem,
              isInCart,
              getCartQuantity,
              getCartTotal
          }
        }>
            {children}
        </CartContext.Provider>
    );
};