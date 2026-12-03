import {useState} from 'react'
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
import {useCart} from "../../context/useCart";
import {formatearMonto} from "../../utils/formatearMonto";
import styles from './Item.module.css'

function Favorito({esFavorito, onclick}) {
    return <span className="badge" onClick={onclick}
                 style={{fontSize: '24px', cursor: 'pointer'}}
    > {esFavorito ? '⭐' : '☆'}
                </span>;
}

export function Item({id, nombre, precio, stock, imagen}) {
    const [esFavorito, setFavorito] = useState(false);
    const marcarODesmarcarComoFavorito = () => {
        setFavorito(!esFavorito);
    };

    // Lógica del Carrito
    const { addToCart, getCantidadActual } = useCart(); // Traemos la función del contexto
    const cantidadActual = getCantidadActual(id) ?? 0;
    const stockDisponible = stock - cantidadActual;

    const manejarAgregarAlCarrito = () => {
        if (cantidad > 0) {
            const unidadTexto = (cantidad === 1) ? 'unidad' : 'unidades';

            const producto = {id, nombre, precio, stock, imagen};

            if (addToCart(producto, cantidad)) {
                toast.info(`¡Agregaste ${cantidad} ${unidadTexto} de '${nombre}' al changuito!`);
                setCantidad(0);
            } else {
                toast.warning(`No hay suficiente stock disponible de '${nombre}'.`);
            }
        }
    };

    const [cantidad, setCantidad] = useState(0);

    const incrementar = () => {
        if (cantidad < stockDisponible) {
            setCantidad(cantidad + 1);
        }
    };

    const decrementar = () => {
        if (cantidad > 0) {
            setCantidad(cantidad - 1);
        }
    };

        return (
            <div className={styles.item}>
                <h3 className="h3">
                    <Link to={`/producto/${id}`}>{nombre}</Link>
                    <Favorito esFavorito={esFavorito} onclick={marcarODesmarcarComoFavorito}/>
                </h3>
            <img className="img-fluid" src={imagen} alt={nombre} width="150"/>
            <p className="lead">Precio: {formatearMonto(precio)}</p>
            <p className="lead">Stock: {stock}</p>
            {/* Cuando le boton detecta un clic (onClick), se ejecuta la función */}
            <div className={`${styles.cantidad} container`}>
                <button className="btn btn-primary" onClick={incrementar}>+1</button>
                <p className="lead" style={{ margin: '0 10px' }}>{cantidadActual} en 🛒</p>
                <button className="btn btn-primary" onClick={decrementar}>-1</button>
            </div>
            <button className="btn btn-primary" onClick={manejarAgregarAlCarrito}>Agregar {cantidad} al Carrito</button>
        </div>
    );
}