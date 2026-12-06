import {useState} from "react";
import {CartContext} from "./CartContext";

export function CartProvider({ children }) {
    const byItemProductId = (productId) => {
        return (item) => item.id === productId;
    }

    const [cart, setCart] = useState([]);
    const [cupon, setCupon] = useState(null);

    const getCantidadActual = (productId) => {
        const item = cart.find(byItemProductId(productId));
        return item ? item.quantity : 0;
    };

    const addToCart = (product, quantity) => {
        if (quantity <= 0) return false;

        const cantidadActual = getCantidadActual(product.id);

        if (cantidadActual + quantity > product.stock) {
            return false;
        }

        if (cantidadActual > 0) {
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

    const aplicarCupon = (nuevoCupon) => setCupon(nuevoCupon);

    const quitarCupon = () => setCupon(null);

    const clearCart = () => {
        setCart([]);
        setCupon(null);
    };

    const removeItem = (productId) => {
        const updatedCart = cart.filter(item => item.id !== productId);
        setCart(updatedCart);
        if (updatedCart.length === 0) {
            setCupon(null);
        }
    };

    const isInCart = (productId) => {
        return cart.some(byItemProductId(productId));
    };

    const getCartQuantity = () => cart.reduce((totalQuantity, item) => totalQuantity + item.quantity, 0);

    const getCartSubtotal = () => cart.reduce((accumulatedSubtotal, item) => accumulatedSubtotal + item.precio * item.quantity, 0);

    const getCartDiscount = () => {
        if (!cupon) return 0;
        return getCartSubtotal() * (cupon.porcentaje / 100);
    };

    const getCartTotal = () => getCartSubtotal() - getCartDiscount();

    return (
        <CartContext.Provider value={
          {
              cart,
              cupon,
              addToCart,
              aplicarCupon,
              quitarCupon,
              clearCart,
              getCantidadActual,
              removeItem,
              isInCart,
              getCartQuantity,
              getCartSubtotal,
              getCartDiscount,
              getCartTotal
          }
        }>
            {children}
        </CartContext.Provider>
    );
}