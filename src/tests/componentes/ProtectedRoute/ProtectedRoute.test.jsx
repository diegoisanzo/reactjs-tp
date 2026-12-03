// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '../../../componentes/ProtectedRoute/ProtectedRoute';

const mockUseAuth = vi.fn();

vi.mock('../../../context/useAuth', () => ({
    useAuth: () => mockUseAuth(),
}));

const renderProtectedRoute = (rolesPermitidos) => {
    return render(
        <MemoryRouter initialEntries={['/admin']}>
            <Routes>
                <Route path="/" element={<div>Inicio</div>} />
                <Route path="/login" element={<div>Login</div>} />
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute rolesPermitidos={rolesPermitidos}>
                            <div>Contenido Protegido</div>
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </MemoryRouter>
    );
};

describe('ProtectedRoute', () => {
    beforeEach(() => {
        cleanup();
        vi.clearAllMocks();
    });

    it('should render loading state while auth is loading', () => {
        mockUseAuth.mockReturnValue({ user: null, loading: true });

        renderProtectedRoute(['admin']);

        expect(screen.getByText('Cargando...')).toBeDefined();
    });

    it('should redirect to /login when user is not authenticated', () => {
        mockUseAuth.mockReturnValue({ user: null, loading: false });

        renderProtectedRoute(['admin']);

        expect(screen.getByText('Login')).toBeDefined();
    });

    it('should redirect to / when authenticated user lacks required role', () => {
        mockUseAuth.mockReturnValue({ user: { email: 'user@test.com', rol: 'cliente' }, loading: false });

        renderProtectedRoute(['admin']);

        expect(screen.getByText('Inicio')).toBeDefined();
    });

    it('should render children when user has an allowed role', () => {
        mockUseAuth.mockReturnValue({ user: { email: 'admin@test.com', rol: 'admin' }, loading: false });

        renderProtectedRoute(['admin']);

        expect(screen.getByText('Contenido Protegido')).toBeDefined();
    });

    it('should render children when user is authenticated and no roles are required', () => {
        mockUseAuth.mockReturnValue({ user: { email: 'user@test.com', rol: 'cliente' }, loading: false });

        renderProtectedRoute(undefined);

        expect(screen.getByText('Contenido Protegido')).toBeDefined();
    });
});
