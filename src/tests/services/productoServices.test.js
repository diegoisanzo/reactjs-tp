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

        const result = await readProductos();

        expect(leerColeccion).toHaveBeenCalledWith(COLECCION);
        expect(result).toEqual(mockProductos);
    });

    it('should read a single producto by id', async () => {
        leerDocumentoPorId.mockResolvedValue(PRODUCTO_MOCK);

        const result = await readProductoPorId('1');

        expect(leerDocumentoPorId).toHaveBeenCalledWith(COLECCION, '1');
        expect(result).toEqual(PRODUCTO_MOCK);
    });

    it('should create a producto in the Productos nacionales collection', async () => {
        const nuevoProducto = { nombre: 'Termo', precio: 15000 };
        const creado = { ...nuevoProducto, id: PRODUCTO_ID };
        crearDocumento.mockResolvedValue(creado);

        const result = await crearProducto(nuevoProducto);

        expect(crearDocumento).toHaveBeenCalledWith(COLECCION, nuevoProducto);
        expect(result).toEqual(creado);
    });

    it('should update a producto by id', async () => {
        const datosActualizados = { nombre: 'Termo Acero', precio: 18000 };
        const actualizado = { ...datosActualizados, id: PRODUCTO_ID };
        actualizarDocumento.mockResolvedValue(actualizado);

        const result = await actualizarProducto(PRODUCTO_ID, datosActualizados);

        expect(actualizarDocumento).toHaveBeenCalledWith(
            COLECCION,
            PRODUCTO_ID,
            datosActualizados
        );
        expect(result).toEqual(actualizado);
    });

    it('should delete a producto by id', async () => {
        eliminarDocumento.mockResolvedValue(undefined);

        await eliminarProducto(PRODUCTO_ID);

        expect(eliminarDocumento).toHaveBeenCalledWith(COLECCION, PRODUCTO_ID);
    });
});
