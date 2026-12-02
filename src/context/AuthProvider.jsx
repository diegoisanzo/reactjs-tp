import {useState, useEffect} from 'react';
import {
    onAuthStateChanged,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "firebase/auth";
import {db, auth} from '../firebase/config.js'
import {doc, getDoc} from "firebase/firestore";
import {AuthContext} from "./AuthContext";

// Crear el proveedor del contexto
export function AuthProvider({children}) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    // Función para registrar un nuevo usuario
    const signup = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };
    // Función para iniciar sesión
    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };
    // Función para cerrar sesión
    const logout = () => {
        signOut(auth);
    };
    useEffect(() => {
        // onAuthStateChanged es el observador de Firebase
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            try {
                if (currentUser) {
                    // Si hay un usuario, buscamos su rol en Firestore.
                    const userDocRef = doc(db, "UsuariosRoles", currentUser.uid);
                    const userDocSnap = await getDoc(userDocRef);
                    if (userDocSnap.exists() && userDocSnap.data().rol ===
                        'admin') {
                        // Si el documento existe y tiene rol de admin, lo asignamos.
                        setUser({...currentUser, rol: 'admin'});
                    } else {
                        // Para cualquier otro caso, es un usuario regular.
                        setUser({...currentUser, rol: 'user'});
                    }
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error("Error al obtener el rol del usuario:", error);
                setUser(currentUser ? {...currentUser, rol: 'user'} : null);
            } finally {
                setLoading(false);
            }
        });
        // Limpiamos el observador al desmontar
        return () => unsubscribe();
    }, [auth, db]); // Agregamos 'auth' como dependencia
    // Crear el objeto 'value' con TODAS las funciones definidas
    const value = {
        user,
        loading, // Es buena práctica pasar el estado de carga también
        signup,
        login,
        // Ahora 'login' sí existe y se puede pasar
        logout,
    };
    // Retornar el Provider, asegurándonos de no renderizar hasta que cargue
    // Esto evita que los componentes hijos puedan acceder a 'user' cuando es null
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
