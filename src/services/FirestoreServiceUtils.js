import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

export const leerColeccion = async (nombreColeccion) => {
    const resp = await getDocs(collection(db, nombreColeccion));
    return resp.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id,
    }));
};

export const leerDocumentoPorId = async (nombreColeccion, id) => {
    const docRef = doc(db, nombreColeccion, id);
    const snapshot = await getDoc(docRef);
    if (!snapshot.exists()) {
        return null;
    }
    return {
        ...snapshot.data(),
        id: snapshot.id,
    };
};

export const crearDocumento = async (nombreColeccion, datos) => {
    const docRef = await addDoc(collection(db, nombreColeccion), datos);
    return {
        ...datos,
        id: docRef.id,
    };
};

export const actualizarDocumento = async (nombreColeccion, id, datosActualizados) => {
    const docRef = doc(db, nombreColeccion, id);
    await updateDoc(docRef, datosActualizados);
    return {
        ...datosActualizados,
        id,
    };
};

export const eliminarDocumento = async (nombreColeccion, id) => {
    const docRef = doc(db, nombreColeccion, id);
    await deleteDoc(docRef);
};
