import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    actualizarDocumento,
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
    crearDocumento: vi.fn(),
    actualizarDocumento: vi.fn(),
    eliminarDocumento: vi.fn(),
}));

const COLECCION = 'Cupones';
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

        const result = await readCupones();

        expect(leerColeccion).toHaveBeenCalledWith(COLECCION);
        expect(result).toEqual(CUPONES_MOCK);
    });

    it('should create a cupon in the Cupones collection', async () => {
        const nuevoCupon = { codigo: 'DESC15', porcentaje: 15 };
        const creado = { ...nuevoCupon, id: 'cup-2' };
        crearDocumento.mockResolvedValue(creado);

        const result = await crearCupon(nuevoCupon);

        expect(crearDocumento).toHaveBeenCalledWith(COLECCION, nuevoCupon);
        expect(result).toEqual(creado);
    });

    it('should update a cupon by id', async () => {
        const datosActualizados = { codigo: 'DESC20', porcentaje: 20 };
        const actualizado = { ...datosActualizados, id: 'cup-2' };
        actualizarDocumento.mockResolvedValue(actualizado);

        const result = await actualizarCupon('cup-2', datosActualizados);

        expect(actualizarDocumento).toHaveBeenCalledWith(COLECCION, 'cup-2', datosActualizados);
        expect(result).toEqual(actualizado);
    });

    it('should delete a cupon by id', async () => {
        eliminarDocumento.mockResolvedValue(undefined);

        await eliminarCupon('cup-2');

        expect(eliminarDocumento).toHaveBeenCalledWith(COLECCION, 'cup-2');
    });

    it('should find a cupon by code ignoring case and whitespace', async () => {
        leerColeccion.mockResolvedValue(CUPONES_MOCK);

        const result = await buscarCuponPorCodigo('  desc10  ');

        expect(leerColeccion).toHaveBeenCalledWith(COLECCION);
        expect(result).toEqual(CUPON_DESC10);
    });

    it('should return null when cupon code does not exist', async () => {
        leerColeccion.mockResolvedValue(CUPONES_MOCK);

        const result = await buscarCuponPorCodigo('INEXISTENTE');

        expect(result).toBeNull();
    });

    it('should return null without querying when cupon code is empty', async () => {
        const result = await buscarCuponPorCodigo('   ');

        expect(leerColeccion).not.toHaveBeenCalled();
        expect(result).toBeNull();
    });
});
