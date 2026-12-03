import { useAuth } from '../../context/useAuth';
import { Navigate } from 'react-router-dom';

export function ProtectedRoute({ rolesPermitidos, children }) {
    const { user, loading } = useAuth();
    // Mientras se verifica el estado de autenticación, mostramos un mensaje de carga.
    // Esto es crucial para no redirigir al login prematuramente en una recarga de página.
    if (loading) {
        return <div>Cargando...</div>;
    }
    // Si no hay un usuario autenticado, redirigimos al login.
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    // Si el usuario está autenticado pero su rol no está permitido, redirigimos al inicio.
    if (rolesPermitidos && !rolesPermitidos.includes(user.rol)) {
        return <Navigate to="/" replace />;
    }

    // Si hay un usuario autorizado, renderizamos el componente hijo protegido.
    return <>{children}</>;
}