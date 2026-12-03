// @vitest-environment jsdom
import { describe, it, vi } from 'vitest';
import { ProtectedRoute } from '../../../componentes/ProtectedRoute/ProtectedRoute';
import { expectTextoVisible, renderConRutas } from '../../helpers/domTestHelper';

const mockUseAuth = vi.fn();

vi.mock('../../../context/useAuth', () => ({
    useAuth: () => mockUseAuth(),
}));

const renderConAuth = (authState, rolesPermitidos) => {
    mockUseAuth.mockReturnValue(authState);
    return renderConRutas(
        '/admin',
        <ProtectedRoute rolesPermitidos={rolesPermitidos}>
            <div>Contenido Protegido</div>
        </ProtectedRoute>
    );
};

describe('ProtectedRoute', () => {
    it('should render loading state while auth is loading', () => {
        renderConAuth({ user: null, loading: true }, ['admin']);

        expectTextoVisible('Cargando...');
    });

    it('should redirect to /login when user is not authenticated', () => {
        renderConAuth({ user: null, loading: false }, ['admin']);

        expectTextoVisible('Login');
    });

    it('should redirect to / when authenticated user lacks required role', () => {
        renderConAuth({ user: { email: 'user@test.com', rol: 'cliente' }, loading: false }, ['admin']);

        expectTextoVisible('Inicio');
    });

    it('should render children when user has an allowed role', () => {
        renderConAuth({ user: { email: 'admin@test.com', rol: 'admin' }, loading: false }, ['admin']);

        expectTextoVisible('Contenido Protegido');
    });

    it('should render children when user is authenticated and no roles are required', () => {
        renderConAuth({ user: { email: 'user@test.com', rol: 'cliente' }, loading: false }, undefined);

        expectTextoVisible('Contenido Protegido');
    });
});
