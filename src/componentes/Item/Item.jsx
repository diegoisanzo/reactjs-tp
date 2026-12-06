import {useState} from 'react'
import {Link} from "react-router-dom";
import {toast} from "react-toastify";
import {useCart} from "../../context/useCart";
import {formatearMonto} from "../../utils/formatearMonto";
import styles from './Item.module.css'

function Favorito({esFavorito, onToggleFavorito}) {
    return <span className={`badge ${styles.favorito}`} onClick={onToggleFavorito}
    > {esFavorito ? '⭐' : '☆'}
                </span>;
}

export function Item({id, nombre, precio, stock, imagen}) {
    const [esFavorito, setEsFavorito] = useState(false);
    const marcarODesmarcarComoFavorito = () => {
        setEsFavorito(!esFavorito);
    };

    // Lógica del Carrito
    const { addToCart, getCantidadActual } = useCart(); // Traemos la función del contexto
    const cantidadActual = getCantidadActual(id) ?? 0;
    const stockDisponible = stock - cantidadActual;

    const manejarAgregarAlCarrito = () => {
        if (cantidadSeleccionada > 0) {
            const unidadTexto = (cantidadSeleccionada === 1) ? 'unidad' : 'unidades';

            const producto = {id, nombre, precio, stock, imagen};

            if (addToCart(producto, cantidadSeleccionada)) {
                toast.info(`¡Agregaste ${cantidadSeleccionada} ${unidadTexto} de '${nombre}' al changuito!`);
                setCantidadSeleccionada(0);
            } else {
                toast.warning(`No hay suficiente stock disponible de '${nombre}'.`);
            }
        }
    };

    const [cantidadSeleccionada, setCantidadSeleccionada] = useState(0);

    const incrementarCantidadSeleccionada = () => {
        if (cantidadSeleccionada < stockDisponible) {
            setCantidadSeleccionada(cantidadSeleccionada + 1);
        }
    };

    const decrementarCantidadSeleccionada = () => {
        if (cantidadSeleccionada > 0) {
            setCantidadSeleccionada(cantidadSeleccionada - 1);
        }
    };

        return (
            <div className={styles.item}>
                <h3 className="h3">
                    <Link to={`/producto/${id}`}>{nombre}</Link>
                    <Favorito esFavorito={esFavorito} onToggleFavorito={marcarODesmarcarComoFavorito}/>
                </h3>
            <img className="img-fluid" src={imagen} alt={nombre} width="150"/>
            <p className="lead">Precio: {formatearMonto(precio)}</p>
            <p className="lead">Stock: {stock}</p>
            {/* Cuando le boton detecta un clic (onClick), se ejecuta la función */}
            <div className={`${styles.cantidad} container`}>
                <button className="btn btn-primary" onClick={incrementarCantidadSeleccionada}>+1</button>
                <p className="lead mx-2 my-0">{cantidadActual} en 🛒</p>
                <button className="btn btn-primary" onClick={decrementarCantidadSeleccionada}>-1</button>
            </div>
            <button className="btn btn-primary" onClick={manejarAgregarAlCarrito}>Agregar {cantidadSeleccionada} al Carrito</button>
        </div>
    );
}