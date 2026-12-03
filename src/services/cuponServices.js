import {
    leerColeccion,
    buscarDocumentoPorCampo,
    crearDocumento,
    actualizarDocumento,
    eliminarDocumento,
} from './FirestoreServiceUtils';

const COLECCION_CUPONES = 'Cupones';

export const readCupones = () => leerColeccion(COLECCION_CUPONES);

export const buscarCuponPorCodigo = async (codigo = '') => {
    const codigoLimpio = typeof codigo === 'string' ? codigo.trim() : '';
    if (!codigoLimpio) {
        return null;
    }

    return buscarDocumentoPorCampo(COLECCION_CUPONES, 'codigo', codigoLimpio);
};

export const crearCupon = (cupon) => crearDocumento(COLECCION_CUPONES, cupon);

export const actualizarCupon = (id, datosActualizados) =>
    actualizarDocumento(COLECCION_CUPONES, id, datosActualizados);

export const eliminarCupon = (id) => eliminarDocumento(COLECCION_CUPONES, id);
