import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { readProductos } from '../../services/productoServices';
import { formatearMonto } from '../../utils/formatearMonto';
import styles from './Productos.module.css';

export function Productos({ mensaje }) {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const obtenerDestacados = async () => {
            try {
                const todosLosProductos = await readProductos();
                const productosDestacados = todosLosProductos.filter((producto) => producto.destacado);
                setProductos(productosDestacados);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        obtenerDestacados();
    }, []);
    if (loading) {
        return <p>Cargando destacados, por favor espere...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }
    return (
        <div >
            <h1>{mensaje}</h1>
            <ul className={styles.productosDetalle}>
                {productos.map((producto) => (
                    <Link key={producto.id} to={`/producto/${producto.id}`}>
                        <div>
                            <h2>{producto.nombre}</h2>
                            <img src={producto.imagen} alt={producto.nombre} width="150"/>
                            <p>Precio**: {formatearMonto(producto.precio)}</p>
                        </div>
                    </Link>
                ))}
            </ul>

        </div>
    );
}