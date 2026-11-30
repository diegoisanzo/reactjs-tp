import {
    leerColeccion,
    crearDocumento,
    actualizarDocumento,
    eliminarDocumento,
} from './FirestoreServiceUtils';

const COLECCION_CUPONES = 'Cupones';

export const readCupones = () => leerColeccion(COLECCION_CUPONES);

export const crearCupon = (cupon) => crearDocumento(COLECCION_CUPONES, cupon);

export const actualizarCupon = (id, datosActualizados) =>
    actualizarDocumento(COLECCION_CUPONES, id, datosActualizados);

export const eliminarCupon = (id) => eliminarDocumento(COLECCION_CUPONES, id);
