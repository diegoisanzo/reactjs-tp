// @vitest-environment jsdom
import { beforeEach, describe, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { GestionCupones } from '../../../componentes/GestionCupones/GestionCupones';
import {
    clickBoton,
    completarCampo,
    esperarTexto,
    expectValorCampo,
} from '../../helpers/domTestHelper';
import { silenciarConsoleError } from '../../helpers/mockTestHelper';
import { expectToastError } from '../../helpers/toastTestHelper';

const mockReadCupones = vi.fn();
const mockCrearCupon = vi.fn();
const mockActualizarCupon = vi.fn();
const mockEliminarCupon = vi.fn();

vi.mock('../../../services/cuponServices', () => ({
    readCupones: (...args) => mockReadCupones(...args),
    crearCupon: (...args) => mockCrearCupon(...args),
    actualizarCupon: (...args) => mockActualizarCupon(...args),
    eliminarCupon: (...args) => mockEliminarCupon(...args),
}));

const LABEL_CODIGO = /Código del cupón/i;
const LABEL_PORCENTAJE = /Porcentaje de descuento/i;
const ERROR_GUARDAR = 'Ocurrió un error al guardar el cupón. Intente nuevamente.';

describe('GestionCupones', () => {
    beforeEach(() => {
        silenciarConsoleError();
    });

    it('should show an error toast when creating a coupon fails', async () => {
        mockReadCupones.mockResolvedValueOnce([]);
        mockCrearCupon.mockRejectedValueOnce(new Error('Firestore error'));

        render(<GestionCupones />);

        completarCampo(LABEL_CODIGO, 'DESC10');
        completarCampo(LABEL_PORCENTAJE, '10');
        clickBoton(/Guardar Nuevo Cupón/i);

        await expectToastError(ERROR_GUARDAR);
        expectValorCampo(LABEL_CODIGO, 'DESC10');
    });

    it('should show an error toast when updating a coupon fails', async () => {
        mockReadCupones.mockResolvedValueOnce([
            { id: 'c1', codigo: 'PROMO20', porcentaje: 20 },
        ]);
        mockActualizarCupon.mockRejectedValueOnce(new Error('Firestore error'));

        render(<GestionCupones />);

        await esperarTexto(/PROMO20/);

        clickBoton(/Editar/i);
        completarCampo(LABEL_PORCENTAJE, '25');
        clickBoton(/Actualizar Cupón/i);

        await expectToastError(ERROR_GUARDAR);
        expectValorCampo(LABEL_CODIGO, 'PROMO20');
    });
});
