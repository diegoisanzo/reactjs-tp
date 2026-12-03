import {Link} from "react-router-dom";
import {useCart} from "../../context/useCart";
import styles from './Header.module.css'
import {useAuth} from "../../context/useAuth";

export function Header() {

    const { getCartQuantity } = useCart();
    const totalItems = getCartQuantity();

    const { user, logout } = useAuth();


    return (
        <header className={`${styles.header} container`}>
            <h1 className="h1">Electro💻 ️+ Arte🖌️</h1>
            <nav>
                <ul className="nav justify-content-center">
                    <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/productos">Productos</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/destacados">Destacados</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/carrito">🛒 Carrito{totalItems > 0 &&
                        <span>({totalItems})</span>}</Link></li>
                    <li className="nav-item"><Link className="nav-link" to="/nosotros">Nosotros</Link></li>
                    {user ? (
                        <>{/* Mostrar Gestion SOLO si el usuario es admin */}
                            {user.rol === 'admin' && (
                            <>
                                <li className="nav-item"><Link className="nav-link" to="/admin/productos">Gesti&oacute;n de Productos</Link></li>
                                <li className="nav-item"><Link className="nav-link" to="/admin/cupones">Gesti&oacute;n de Cupones</Link></li>
                            </>
                            )}
                            <li className="nav-item d-flex align-items-center">
                                ¡Hola, {user.email}!&nbsp;
                                <button className="btn btn-primary" onClick={logout}>Cerrar Sesión</button>
                            </li>
                        </>
                    ) : (
                        <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                    )}
                </ul>
            </nav>
        </header>
    );
}