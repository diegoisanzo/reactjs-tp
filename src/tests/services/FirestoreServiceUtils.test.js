import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    limit,
    query,
    updateDoc,
    where,
} from 'firebase/firestore';
import { db } from '../../firebase/config';
import {
    actualizarDocumento,
    buscarDocumentoPorCampo,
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
    limit: vi.fn(),
    query: vi.fn(),
    updateDoc: vi.fn(),
    where: vi.fn(),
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

            expect(await leerColeccion(COLECCION_PRODUCTOS)).toEqual([
                { id: '1', ...MATE },
                { id: '2', ...termo },
            ]);
            expect(collection).toHaveBeenCalledWith(db, COLECCION_PRODUCTOS);
            expect(getDocs).toHaveBeenCalledWith(colRef);
        });

        it('should return an empty array when the collection has no documents', async () => {
            mockCollectionRef(COLECCION_PRODUCTOS);
            getDocs.mockResolvedValue({ docs: [] });

            expect(await leerColeccion(COLECCION_PRODUCTOS)).toEqual([]);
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

            expect(await leerDocumentoPorId(COLECCION_PRODUCTOS, 'abc')).toEqual({ id: 'abc', ...MATE });
            expect(doc).toHaveBeenCalledWith(db, COLECCION_PRODUCTOS, 'abc');
            expect(getDoc).toHaveBeenCalledWith(docRef);
        });

        it('should return null when the document does not exist', async () => {
            const docRef = mockDocRef(`${COLECCION_PRODUCTOS}/inexistente`);
            getDoc.mockResolvedValue({
                exists: () => false,
            });

            expect(await leerDocumentoPorId(COLECCION_PRODUCTOS, 'inexistente')).toBeNull();
            expect(doc).toHaveBeenCalledWith(db, COLECCION_PRODUCTOS, 'inexistente');
            expect(getDoc).toHaveBeenCalledWith(docRef);
        });
    });

    describe('buscarDocumentoPorCampo', () => {
        it('should return the first matching document with its id', async () => {
            const colRef = mockCollectionRef(COLECCION_CUPONES);
            const whereConstraint = { type: 'where', field: 'codigo', value: 'DESC10' };
            const limitConstraint = { type: 'limit', count: 1 };
            const queryRef = { colRef, whereConstraint, limitConstraint };
            where.mockReturnValue(whereConstraint);
            limit.mockReturnValue(limitConstraint);
            query.mockReturnValue(queryRef);
            getDocs.mockResolvedValue({
                docs: [{ id: CUPON_ID, data: () => ({ codigo: 'DESC10', porcentaje: 10 }) }],
            });

            expect(await buscarDocumentoPorCampo(COLECCION_CUPONES, 'codigo', 'DESC10')).toEqual({
                id: CUPON_ID,
                codigo: 'DESC10',
                porcentaje: 10,
            });
            expect(collection).toHaveBeenCalledWith(db, COLECCION_CUPONES);
            expect(where).toHaveBeenCalledWith('codigo', '==', 'DESC10');
            expect(limit).toHaveBeenCalledWith(1);
            expect(query).toHaveBeenCalledWith(colRef, whereConstraint, limitConstraint);
            expect(getDocs).toHaveBeenCalledWith(queryRef);
        });

        it('should return null when no document matches', async () => {
            mockCollectionRef(COLECCION_CUPONES);
            query.mockReturnValue({ type: 'query' });
            getDocs.mockResolvedValue({ docs: [] });

            expect(await buscarDocumentoPorCampo(COLECCION_CUPONES, 'codigo', 'INEXISTENTE')).toBeNull();
        });
    });

    describe('crearDocumento', () => {
        it('should add the document and return the data with the generated id', async () => {
            const colRef = mockCollectionRef(COLECCION_CUPONES);
            const nuevoCupon = { codigo: 'DESC10', descuento: 10 };
            addDoc.mockResolvedValue({ id: 'nuevo-id' });

            expect(await crearDocumento(COLECCION_CUPONES, nuevoCupon)).toEqual({ ...nuevoCupon, id: 'nuevo-id' });
            expect(collection).toHaveBeenCalledWith(db, COLECCION_CUPONES);
            expect(addDoc).toHaveBeenCalledWith(colRef, nuevoCupon);
        });
    });

    describe('actualizarDocumento', () => {
        it('should update the document and return the updated data with its id', async () => {
            const docRef = mockDocRef(`${COLECCION_CUPONES}/${CUPON_ID}`);
            const datosActualizados = { codigo: 'DESC20', descuento: 20 };
            updateDoc.mockResolvedValue(undefined);

            expect(await actualizarDocumento(COLECCION_CUPONES, CUPON_ID, datosActualizados)).toEqual({
                ...datosActualizados,
                id: CUPON_ID,
            });
            expect(doc).toHaveBeenCalledWith(db, COLECCION_CUPONES, CUPON_ID);
            expect(updateDoc).toHaveBeenCalledWith(docRef, datosActualizados);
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
