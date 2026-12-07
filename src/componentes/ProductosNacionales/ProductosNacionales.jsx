import { useState, useEffect } from 'react';
import { readProductos } from '../../services/productoServices';
import { ProductoNacional } from '../ProductoNacional/ProductoNacional';

export function ProductosNacionales() {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const productosObtenidos = await readProductos();
                setProductos(productosObtenidos);
            } catch (error) {
                console.error('Error al cargar productos nacionales:', error);
            }
        };

        obtenerProductos();
    }, []);

    return (
        <div>
            <h1>Productos Nacionales</h1>
            <div>
                {/* 5. Mapeamos el estado `productos` para renderizar cada uno */}
                {productos.map((producto) => (
                    <ProductoNacional key={producto.id} producto={producto} />
                ))}
            </div>
        </div>
    );
}