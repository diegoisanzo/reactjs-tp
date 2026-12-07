import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { readProductoPorId } from '../../../services/productoServices';
import { formatearMonto } from '../../../utils/formatearMonto';
import styles from './ProductoDetalle.module.css';

export function ProductoDetalle() {
    const { id: productoId } = useParams();
    const [producto, setProducto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const obtenerProducto = async () => {
            setLoading(true);
            setError(null);
            try {
                const productoEncontrado = await readProductoPorId(productoId);
                setProducto(productoEncontrado);
            } catch (error) {
                console.error('Error al cargar el producto:', error);
                setError('No se pudo cargar el detalle del producto.');
                setProducto(null);
            } finally {
                setLoading(false);
            }
        };

        obtenerProducto();
    }, [productoId]);

    if (loading) {
        return <h2>Cargando detalle del producto...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    if (!producto) {
        return <h2>Producto no encontrado.</h2>;
    }

    return (
        <div>
            <h2>Detalle del Producto: {producto.nombre}</h2>
            <img className={`img-fluid ${styles.imagen}`} src={producto.imagen} alt={producto.nombre} />
            <h3>{formatearMonto(producto.precio)}</h3>
            <p>{producto.descripcion}</p>

            {producto.tecnica && <p className="lead">Técnica: {producto.tecnica}</p>}
            {producto.medidas && <p className="lead">Medidas: {producto.medidas}</p>}

            <Link to="/">Inicio</Link>
        </div>
    );
}