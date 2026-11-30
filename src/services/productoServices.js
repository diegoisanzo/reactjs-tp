import {
    leerColeccion,
    leerDocumentoPorId,
    crearDocumento,
    actualizarDocumento,
    eliminarDocumento,
} from './FirestoreServiceUtils';

const COLECCION_PRODUCTOS = 'Productos nacionales';

export const readProductos = () => leerColeccion(COLECCION_PRODUCTOS);

export const readProductoPorId = (id) => leerDocumentoPorId(COLECCION_PRODUCTOS, id);

export const crearProducto = (producto) => crearDocumento(COLECCION_PRODUCTOS, producto);

export const actualizarProducto = (id, datosActualizados) =>
    actualizarDocumento(COLECCION_PRODUCTOS, id, datosActualizados);

export const eliminarProducto = (id) => eliminarDocumento(COLECCION_PRODUCTOS, id);
