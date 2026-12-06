import { formatearMonto } from '../../utils/formatearMonto.js';
import styles from './ProductoNacional.module.css';

export function ProductoNacional({ producto }) {
    const imageSrc = producto.imagen ? producto.imagen : producto.urlImagen;

    return (
        <div>
            <img className={`img-fluid ${styles.imagen}`} src={imageSrc} alt={producto.nombre} />
            <h3>{producto.nombre}</h3>
            <p>Categoría: {producto.categoria}</p>
            <p>Precio: {formatearMonto(producto.precio)}</p>
            <p>Stock: {producto.stock} unidades</p>
            <hr />
        </div>
    );
}
