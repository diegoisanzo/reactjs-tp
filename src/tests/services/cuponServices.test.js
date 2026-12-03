import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    actualizarDocumento,
    buscarDocumentoPorCampo,
    crearDocumento,
    eliminarDocumento,
    leerColeccion,
} from '../../services/FirestoreServiceUtils';
import {
    actualizarCupon,
    buscarCuponPorCodigo,
    crearCupon,
    eliminarCupon,
    readCupones,
} from '../../services/cuponServices';

vi.mock('../../services/FirestoreServiceUtils', () => ({
    leerColeccion: vi.fn(),
    buscarDocumentoPorCampo: vi.fn(),
    crearDocumento: vi.fn(),
    actualizarDocumento: vi.fn(),
    eliminarDocumento: vi.fn(),
}));

const COLECCION = 'Cupones';
const CUPON_ID = 'cup-2';
const CUPON_DESC10 = { id: '1', codigo: 'DESC10', porcentaje: 10 };
const CUPONES_MOCK = [
    CUPON_DESC10,
    { id: '2', codigo: 'PROMO25', porcentaje: 25 },
];

describe('cuponServices', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should read all cupones from the Cupones collection', async () => {
        leerColeccion.mockResolvedValue(CUPONES_MOCK);

        expect(await readCupones()).toEqual(CUPONES_MOCK);
        expect(leerColeccion).toHaveBeenCalledWith(COLECCION);
    });

    it('should create a cupon in the Cupones collection', async () => {
        const nuevoCupon = { codigo: 'DESC15', porcentaje: 15 };
        const creado = { ...nuevoCupon, id: CUPON_ID };
        crearDocumento.mockResolvedValue(creado);

        expect(await crearCupon(nuevoCupon)).toEqual(creado);
        expect(crearDocumento).toHaveBeenCalledWith(COLECCION, nuevoCupon);
    });

    it('should update a cupon by id', async () => {
        const datosActualizados = { codigo: 'DESC20', porcentaje: 20 };
        const actualizado = { ...datosActualizados, id: CUPON_ID };
        actualizarDocumento.mockResolvedValue(actualizado);

        expect(await actualizarCupon(CUPON_ID, datosActualizados)).toEqual(actualizado);
        expect(actualizarDocumento).toHaveBeenCalledWith(COLECCION, CUPON_ID, datosActualizados);
    });

    it('should delete a cupon by id', async () => {
        eliminarDocumento.mockResolvedValue(undefined);

        await eliminarCupon(CUPON_ID);

        expect(eliminarDocumento).toHaveBeenCalledWith(COLECCION, CUPON_ID);
    });

    it('should find a cupon by trimmed code using a filtered query', async () => {
        buscarDocumentoPorCampo.mockResolvedValue(CUPON_DESC10);

        expect(await buscarCuponPorCodigo('  DESC10  ')).toEqual(CUPON_DESC10);
        expect(buscarDocumentoPorCampo).toHaveBeenCalledWith(COLECCION, 'codigo', 'DESC10');
    });

    it('should return null when cupon code does not exist', async () => {
        buscarDocumentoPorCampo.mockResolvedValue(null);

        expect(await buscarCuponPorCodigo('INEXISTENTE')).toBeNull();
        expect(buscarDocumentoPorCampo).toHaveBeenCalledWith(COLECCION, 'codigo', 'INEXISTENTE');
    });

    it('should return null without querying when cupon code is empty', async () => {
        expect(await buscarCuponPorCodigo('   ')).toBeNull();
        expect(buscarDocumentoPorCampo).not.toHaveBeenCalled();
    });
});
