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

const COLECCION_PRODUCTOS = 'Productos';
const COLECCION_CUPONES = 'Cupones';
const CUPON_ID = 'cup-1';
const MATE = { nombre: 'Mate', precio: 5000 };

const mockCollectionRef = (path) => {
    const ref = { path };
    collection.mockReturnValue(ref);
    return ref;
};

const mockDocRef = (path) => {
    const ref = { path };
    doc.mockReturnValue(ref);
    return ref;
};

describe('FirestoreServiceUtils', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('leerColeccion', () => {
        it('should return all documents with their ids', async () => {
            const colRef = mockCollectionRef(COLECCION_PRODUCTOS);
            const termo = { nombre: 'Termo', precio: 15000 };
            getDocs.mockResolvedValue({
                docs: [
                    { id: '1', data: () => MATE },
                    { id: '2', data: () => termo },
                ],
            });

            const result = await leerColeccion(COLECCION_PRODUCTOS);

            expect(collection).toHaveBeenCalledWith(db, COLECCION_PRODUCTOS);
            expect(getDocs).toHaveBeenCalledWith(colRef);
            expect(result).toEqual([
                { id: '1', ...MATE },
                { id: '2', ...termo },
            ]);
        });

        it('should return an empty array when the collection has no documents', async () => {
            mockCollectionRef(COLECCION_PRODUCTOS);
            getDocs.mockResolvedValue({ docs: [] });

            const result = await leerColeccion(COLECCION_PRODUCTOS);

            expect(result).toEqual([]);
        });
    });

    describe('leerDocumentoPorId', () => {
        it('should return the document with its id when it exists', async () => {
            const docRef = mockDocRef(`${COLECCION_PRODUCTOS}/abc`);
            getDoc.mockResolvedValue({
                exists: () => true,
                id: 'abc',
                data: () => MATE,
            });

            const result = await leerDocumentoPorId(COLECCION_PRODUCTOS, 'abc');

            expect(doc).toHaveBeenCalledWith(db, COLECCION_PRODUCTOS, 'abc');
            expect(getDoc).toHaveBeenCalledWith(docRef);
            expect(result).toEqual({ id: 'abc', ...MATE });
        });

        it('should return null when the document does not exist', async () => {
            const docRef = mockDocRef(`${COLECCION_PRODUCTOS}/inexistente`);
            getDoc.mockResolvedValue({
                exists: () => false,
            });

            const result = await leerDocumentoPorId(COLECCION_PRODUCTOS, 'inexistente');

            expect(doc).toHaveBeenCalledWith(db, COLECCION_PRODUCTOS, 'inexistente');
            expect(getDoc).toHaveBeenCalledWith(docRef);
            expect(result).toBeNull();
        });
    });

    describe('crearDocumento', () => {
        it('should add the document and return the data with the generated id', async () => {
            const colRef = mockCollectionRef(COLECCION_CUPONES);
            const nuevoCupon = { codigo: 'DESC10', descuento: 10 };
            addDoc.mockResolvedValue({ id: 'nuevo-id' });

            const result = await crearDocumento(COLECCION_CUPONES, nuevoCupon);

            expect(collection).toHaveBeenCalledWith(db, COLECCION_CUPONES);
            expect(addDoc).toHaveBeenCalledWith(colRef, nuevoCupon);
            expect(result).toEqual({ ...nuevoCupon, id: 'nuevo-id' });
        });
    });

    describe('actualizarDocumento', () => {
        it('should update the document and return the updated data with its id', async () => {
            const docRef = mockDocRef(`${COLECCION_CUPONES}/${CUPON_ID}`);
            const datosActualizados = { codigo: 'DESC20', descuento: 20 };
            updateDoc.mockResolvedValue(undefined);

            const result = await actualizarDocumento(COLECCION_CUPONES, CUPON_ID, datosActualizados);

            expect(doc).toHaveBeenCalledWith(db, COLECCION_CUPONES, CUPON_ID);
            expect(updateDoc).toHaveBeenCalledWith(docRef, datosActualizados);
            expect(result).toEqual({ ...datosActualizados, id: CUPON_ID });
        });
    });

    describe('eliminarDocumento', () => {
        it('should delete the document by collection and id', async () => {
            const docRef = mockDocRef(`${COLECCION_CUPONES}/${CUPON_ID}`);
            deleteDoc.mockResolvedValue(undefined);

            await eliminarDocumento(COLECCION_CUPONES, CUPON_ID);

            expect(doc).toHaveBeenCalledWith(db, COLECCION_CUPONES, CUPON_ID);
            expect(deleteDoc).toHaveBeenCalledWith(docRef);
        });
    });
});
