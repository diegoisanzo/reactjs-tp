import { formatearMonto } from '../../utils/formatearMonto.js';

export function ProductoNacional({ producto }) {
    const src = producto.imagen ? producto.imagen : producto.urlImagen;

    return (
        <div>
            <img src={src} alt={producto.nombre} style={{ width: '100px' }} />
            <h3>{producto.nombre}</h3>
            <p>Categoría: {producto.categoria}</p>
            <p>Precio: {formatearMonto(producto.precio)}</p>
            <p>Stock: {producto.stock} unidades</p>
            <hr />
        </div>
    );
}
