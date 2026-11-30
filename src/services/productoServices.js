import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

const COLECCION_PRODUCTOS = 'Productos nacionales';
const productosDB = collection(db, COLECCION_PRODUCTOS);

export const readProductos = async () => {
    const resp = await getDocs(productosDB);
    return resp.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id,
    }));
};

export const readProductoPorId = async (id) => {
    const docRef = doc(db, COLECCION_PRODUCTOS, id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
        return null;
    }
    return {
        ...snapshot.data(),
        id: snapshot.id,
    };
};

export const crearProducto = async (producto) => {
    const docRef = await addDoc(productosDB, producto);
    return {
        ...producto,
        id: docRef.id,
    };
};

export const actualizarProducto = async (id, datosActualizados) => {
    const docRef = doc(db, COLECCION_PRODUCTOS, id);
    await updateDoc(docRef, datosActualizados);
    return {
        ...datosActualizados,
        id,
    };
};

export const eliminarProducto = async (id) => {
    const docRef = doc(db, COLECCION_PRODUCTOS, id);
    await deleteDoc(docRef);
};