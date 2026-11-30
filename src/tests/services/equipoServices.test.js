import { beforeEach, describe, expect, it, vi } from 'vitest';
import { leerColeccion } from '../../services/FirestoreServiceUtils';
import { readEquipo } from '../../services/equipoServices';

vi.mock('../../services/FirestoreServiceUtils', () => ({
    leerColeccion: vi.fn(),
}));

describe('equipoServices', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should read all team members from the Equipo collection', async () => {
        const mockEquipo = [{ id: '1', nombre: 'Ana', rol: 'Desarrolladora' }];
        leerColeccion.mockResolvedValue(mockEquipo);

        const result = await readEquipo();

        expect(leerColeccion).toHaveBeenCalledWith('Equipo');
        expect(result).toEqual(mockEquipo);
    });
});
