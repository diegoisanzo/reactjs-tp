import { beforeEach, describe, expect, it, vi } from 'vitest';
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../../firebase/config';
import {
    actualizarDocumento,
    crearDocumento,
    eliminarDocumento,
    leerColeccion,
    leerDocumentoPorId,
} from '../../services/FirestoreServiceUtils';

vi.mock('firebase/firestore', () => ({
    addDoc: vi.fn(),
    collection: vi.fn(),
    deleteDoc: vi.fn(),
    doc: vi.fn(),
    getDoc: vi.fn(),
    getDocs: vi.fn(),
    updateDoc: vi.fn(),
}));

vi.mock('../../firebase/config', () => ({
    db: { name: 'mock-db' },
}));

describe('FirestoreServiceUtils', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('leerColeccion', () => {
        it('should return all documents with their ids', async () => {
            const mockColRef = { path: 'Productos' };
            collection.mockReturnValue(mockColRef);
            getDocs.mockResolvedValue({
                docs: [
                    { id: '1', data: () => ({ nombre: 'Mate', precio: 5000 }) },
                    { id: '2', data: () => ({ nombre: 'Termo', precio: 15000 }) },
                ],
            });

            const result = await leerColeccion('Productos');

            expect(collection).toHaveBeenCalledWith(db, 'Productos');
            expect(getDocs).toHaveBeenCalledWith(mockColRef);
            expect(result).toEqual([
                { id: '1', nombre: 'Mate', precio: 5000 },
                { id: '2', nombre: 'Termo', precio: 15000 },
            ]);
        });

        it('should return an empty array when the collection has no documents', async () => {
            const mockColRef = { path: 'Productos' };
            collection.mockReturnValue(mockColRef);
            getDocs.mockResolvedValue({ docs: [] });

            const result = await leerColeccion('Productos');

            expect(result).toEqual([]);
        });
    });

    describe('leerDocumentoPorId', () => {
        it('should return the document with its id when it exists', async () => {
            const mockDocRef = { path: 'Productos/abc' };
            doc.mockReturnValue(mockDocRef);
            getDoc.mockResolvedValue({
                exists: () => true,
                id: 'abc',
                data: () => ({ nombre: 'Mate', precio: 5000 }),
            });

            const result = await leerDocumentoPorId('Productos', 'abc');

            expect(doc).toHaveBeenCalledWith(db, 'Productos', 'abc');
            expect(getDoc).toHaveBeenCalledWith(mockDocRef);
            expect(result).toEqual({ id: 'abc', nombre: 'Mate', precio: 5000 });
        });

        it('should return null when the document does not exist', async () => {
            const mockDocRef = { path: 'Productos/inexistente' };
            doc.mockReturnValue(mockDocRef);
            getDoc.mockResolvedValue({
                exists: () => false,
            });

            const result = await leerDocumentoPorId('Productos', 'inexistente');

            expect(doc).toHaveBeenCalledWith(db, 'Productos', 'inexistente');
            expect(getDoc).toHaveBeenCalledWith(mockDocRef);
            expect(result).toBeNull();
        });
    });

    describe('crearDocumento', () => {
        it('should add the document and return the data with the generated id', async () => {
            const mockColRef = { path: 'Cupones' };
            const nuevoCupon = { codigo: 'DESC10', descuento: 10 };
            collection.mockReturnValue(mockColRef);
            addDoc.mockResolvedValue({ id: 'nuevo-id' });

            const result = await crearDocumento('Cupones', nuevoCupon);

            expect(collection).toHaveBeenCalledWith(db, 'Cupones');
            expect(addDoc).toHaveBeenCalledWith(mockColRef, nuevoCupon);
            expect(result).toEqual({ codigo: 'DESC10', descuento: 10, id: 'nuevo-id' });
        });
    });

    describe('actualizarDocumento', () => {
        it('should update the document and return the updated data with its id', async () => {
            const mockDocRef = { path: 'Cupones/cup-1' };
            const datosActualizados = { codigo: 'DESC20', descuento: 20 };
            doc.mockReturnValue(mockDocRef);
            updateDoc.mockResolvedValue(undefined);

            const result = await actualizarDocumento('Cupones', 'cup-1', datosActualizados);

            expect(doc).toHaveBeenCalledWith(db, 'Cupones', 'cup-1');
            expect(updateDoc).toHaveBeenCalledWith(mockDocRef, datosActualizados);
            expect(result).toEqual({ codigo: 'DESC20', descuento: 20, id: 'cup-1' });
        });
    });

    describe('eliminarDocumento', () => {
        it('should delete the document by collection and id', async () => {
            const mockDocRef = { path: 'Cupones/cup-1' };
            doc.mockReturnValue(mockDocRef);
            deleteDoc.mockResolvedValue(undefined);

            await eliminarDocumento('Cupones', 'cup-1');

            expect(doc).toHaveBeenCalledWith(db, 'Cupones', 'cup-1');
            expect(deleteDoc).toHaveBeenCalledWith(mockDocRef);
        });
    });
});
