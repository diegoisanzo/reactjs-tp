import {
    leerColeccion,
    crearDocumento,
    actualizarDocumento,
    eliminarDocumento,
} from './FirestoreServiceUtils';

const COLECCION_CUPONES = 'Cupones';

const normalizarCodigo = (codigo = '') => codigo.trim().toLowerCase();

export const readCupones = () => leerColeccion(COLECCION_CUPONES);

export const buscarCuponPorCodigo = async (codigo) => {
    const codigoNormalizado = normalizarCodigo(codigo);
    if (!codigoNormalizado) {
        return null;
    }

    const cupones = await readCupones();
    const cuponEncontrado = cupones.find(
        (cupon) => normalizarCodigo(cupon.codigo) === codigoNormalizado
    );

    return cuponEncontrado ?? null;
};

export const crearCupon = (cupon) => crearDocumento(COLECCION_CUPONES, cupon);

export const actualizarCupon = (id, datosActualizados) =>
    actualizarDocumento(COLECCION_CUPONES, id, datosActualizados);

export const eliminarCupon = (id) => eliminarDocumento(COLECCION_CUPONES, id);
