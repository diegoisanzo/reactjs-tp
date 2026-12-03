import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    actualizarDocumento,
    crearDocumento,
    eliminarDocumento,
    leerColeccion,
    leerDocumentoPorId,
} from '../../services/FirestoreServiceUtils';
import {
    actualizarProducto,
    crearProducto,
    eliminarProducto,
    readProductoPorId,
    readProductos,
} from '../../services/productoServices';

vi.mock('../../services/FirestoreServiceUtils', () => ({
    leerColeccion: vi.fn(),
    leerDocumentoPorId: vi.fn(),
    crearDocumento: vi.fn(),
    actualizarDocumento: vi.fn(),
    eliminarDocumento: vi.fn(),
}));

const COLECCION = 'Productos nacionales';
const PRODUCTO_ID = 'prod-2';
const PRODUCTO_MOCK = { id: '1', nombre: 'Mate', precio: 5000 };

describe('productoServices', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should read all productos from the Productos nacionales collection', async () => {
        const mockProductos = [PRODUCTO_MOCK];
        leerColeccion.mockResolvedValue(mockProductos);

        expect(await readProductos()).toEqual(mockProductos);
        expect(leerColeccion).toHaveBeenCalledWith(COLECCION);
    });

    it('should read a single producto by id', async () => {
        leerDocumentoPorId.mockResolvedValue(PRODUCTO_MOCK);

        expect(await readProductoPorId('1')).toEqual(PRODUCTO_MOCK);
        expect(leerDocumentoPorId).toHaveBeenCalledWith(COLECCION, '1');
    });

    it('should create a producto in the Productos nacionales collection', async () => {
        const nuevoProducto = { nombre: 'Termo', precio: 15000 };
        const creado = { ...nuevoProducto, id: PRODUCTO_ID };
        crearDocumento.mockResolvedValue(creado);

        expect(await crearProducto(nuevoProducto)).toEqual(creado);
        expect(crearDocumento).toHaveBeenCalledWith(COLECCION, nuevoProducto);
    });

    it('should update a producto by id', async () => {
        const datosActualizados = { nombre: 'Termo Acero', precio: 18000 };
        const actualizado = { ...datosActualizados, id: PRODUCTO_ID };
        actualizarDocumento.mockResolvedValue(actualizado);

        expect(await actualizarProducto(PRODUCTO_ID, datosActualizados)).toEqual(actualizado);
        expect(actualizarDocumento).toHaveBeenCalledWith(
            COLECCION,
            PRODUCTO_ID,
            datosActualizados
        );
    });

    it('should delete a producto by id', async () => {
        eliminarDocumento.mockResolvedValue(undefined);

        await eliminarProducto(PRODUCTO_ID);

        expect(eliminarDocumento).toHaveBeenCalledWith(COLECCION, PRODUCTO_ID);
    });
});
