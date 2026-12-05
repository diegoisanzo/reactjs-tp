import {useState} from "react";
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
import {useCart} from "../../context/useCart";
import {buscarCuponPorCodigo} from "../../services/cuponServices";
import {formatearMonto} from "../../utils/formatearMonto";
import {formatearPorcentaje} from "../../utils/formatearPorcentaje";

export function Cart() {
    // 2. Obtenemos el estado 'cart' y las funciones que necesitemos del contexto
    const {
        cart,
        cupon,
        aplicarCupon,
        quitarCupon,
        clearCart,
        getCartSubtotal,
        getCartDiscount,
        getCartTotal,
        removeItem,
    } = useCart();

    const [codigoCupon, setCodigoCupon] = useState("");
    const [errorCupon, setErrorCupon] = useState(null);
    const [buscandoCupon, setBuscandoCupon] = useState(false);

    const handleAplicarCupon = async (e) => {
        e.preventDefault();
        setErrorCupon(null);

        if (!codigoCupon.trim()) {
            setErrorCupon("Ingresá un código de cupón.");
            return;
        }

        setBuscandoCupon(true);
        try {
            const cuponEncontrado = await buscarCuponPorCodigo(codigoCupon);
            if (!cuponEncontrado) {
                setErrorCupon("Cupón no encontrado.");
                return;
            }
            aplicarCupon(cuponEncontrado);
            setCodigoCupon("");
        } catch (error) {
            console.error("Error al buscar cupón:", error);
            setErrorCupon("Ocurrió un error al validar el cupón. Intentá nuevamente.");
        } finally {
            setBuscandoCupon(false);
        }
    };

    const handleQuitarCupon = () => {
        quitarCupon();
        setErrorCupon(null);
    };

    // Si el carrito está vacío, mostramos un mensaje
    if (cart.length === 0) {
        return (
            <div>
                <h1>El carrito está vacío</h1>
                <p>Agrega productos para continuar la compra.</p>
                <Link className="nav-link" to="/productos">
                    Ver Productos...
                </Link>
            </div>
        );
    }

    // Si hay productos, los mostramos
    return (
        <div>
            <h1>Carrito de Compras</h1>
            {cart.map(item => (
                <div key={item.id} className="border rounded p-3 mb-3">
                    <h4>{item.nombre}</h4>
                    <p>Cantidad: {item.quantity}</p>
                    <p>Precio unitario: {formatearMonto(item.precio)}</p>
                    <p>Subtotal: {formatearMonto(item.precio * item.quantity)}</p>
                    <button type="button" className="btn btn-primary" onClick={() => removeItem(item.id)}>
                        Eliminar ❌️
                    </button>
                </div>
            ))}
            <hr />
            <div>
                {cupon ? (
                    <div>
                        <p>
                            Cupón aplicado: <strong>{cupon.codigo}</strong> ({formatearPorcentaje(cupon.porcentaje)} de descuento)
                        </p>
                        <button type="button" className="btn btn-primary" onClick={handleQuitarCupon}>
                            Quitar cupón ❌️
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleAplicarCupon}>
                        <label htmlFor="cart-cupon-codigo">¿Tenés un cupón de descuento?</label>
                        <input
                            id="cart-cupon-codigo"
                            type="text"
                            placeholder="Ej: DESC10"
                            value={codigoCupon}
                            onChange={(e) => setCodigoCupon(e.target.value)}
                            disabled={buscandoCupon}
                        />
                        <button type="submit" className="btn btn-primary" disabled={buscandoCupon}>
                            {buscandoCupon ? "Validando..." : "Aplicar cupón"}
                        </button>
                        {errorCupon && <p>{errorCupon}</p>}
                    </form>
                )}
            </div>
            <hr />
            {cupon && (
                <>
                    <p>Subtotal: {formatearMonto(getCartSubtotal())}</p>
                    <p>Descuento ({formatearPorcentaje(cupon.porcentaje)}): -{formatearMonto(getCartDiscount())}</p>
                </>
            )}
            <h3>Total a pagar: {formatearMonto(getCartTotal())}</h3>
            <button className="btn btn-primary" onClick={clearCart}>Vaciar Carrito</button>
            <Link to="/"
                  onClick={() => {
                        toast.success("Gracias por comprar");
                        clearCart();
                      }
                  }
                  className="btn btn-primary ms-2">
                Finalizar Compra
            </Link>
        </div>
    );
}