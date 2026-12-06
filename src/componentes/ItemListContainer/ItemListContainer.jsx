import { useEffect, useState } from 'react';
import { readProductos } from '../../services/productoServices';
import { ItemList } from '../ItemList/ItemList';
import styles from './ItemListContainer.module.css';

export function ItemListContainer({ mensaje }) {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const productosObtenidos = await readProductos();
                setProductos(productosObtenidos);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        obtenerProductos();
    }, []);

    if (loading) {
        return <p className="lead">Cargando productos, por favor espere...</p>;
    }

    if (error) {
        return <p className="lead">Error: {error}</p>;
    }

    return (
        <div className="container">
            <h2 className={`${styles.subtitulo} h2`}>{mensaje}</h2>
            <div className={`${styles.container}`}>
                <ItemList productos={productos} mensaje={"Black Friday*"}/>
            </div>
        </div>
    );
}
