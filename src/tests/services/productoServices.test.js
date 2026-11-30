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

describe('productoServices', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should read all productos from the Productos nacionales collection', async () => {
        const mockProductos = [{ id: '1', nombre: 'Mate', precio: 5000 }];
        leerColeccion.mockResolvedValue(mockProductos);

        const result = await readProductos();

        expect(leerColeccion).toHaveBeenCalledWith('Productos nacionales');
        expect(result).toEqual(mockProductos);
    });

    it('should read a single producto by id', async () => {
        const mockProducto = { id: '1', nombre: 'Mate', precio: 5000 };
        leerDocumentoPorId.mockResolvedValue(mockProducto);

        const result = await readProductoPorId('1');

        expect(leerDocumentoPorId).toHaveBeenCalledWith('Productos nacionales', '1');
        expect(result).toEqual(mockProducto);
    });

    it('should create a producto in the Productos nacionales collection', async () => {
        const nuevoProducto = { nombre: 'Termo', precio: 15000 };
        const creado = { ...nuevoProducto, id: 'prod-2' };
        crearDocumento.mockResolvedValue(creado);

        const result = await crearProducto(nuevoProducto);

        expect(crearDocumento).toHaveBeenCalledWith('Productos nacionales', nuevoProducto);
        expect(result).toEqual(creado);
    });

    it('should update a producto by id', async () => {
        const datosActualizados = { nombre: 'Termo Acero', precio: 18000 };
        const actualizado = { ...datosActualizados, id: 'prod-2' };
        actualizarDocumento.mockResolvedValue(actualizado);

        const result = await actualizarProducto('prod-2', datosActualizados);

        expect(actualizarDocumento).toHaveBeenCalledWith(
            'Productos nacionales',
            'prod-2',
            datosActualizados
        );
        expect(result).toEqual(actualizado);
    });

    it('should delete a producto by id', async () => {
        eliminarDocumento.mockResolvedValue(undefined);

        await eliminarProducto('prod-2');

        expect(eliminarDocumento).toHaveBeenCalledWith('Productos nacionales', 'prod-2');
    });
});
