// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ConfirmModal } from '../../../componentes/ConfirmModal/ConfirmModal';
import { clickBoton, expectTextoVisible } from '../../helpers/domTestHelper';

describe('ConfirmModal', () => {
    it('should not render anything when closed', () => {
        const { container } = render(
            <ConfirmModal
                abierto={false}
                mensaje="¿Confirmar?"
                onConfirmar={vi.fn()}
                onCancelar={vi.fn()}
            />
        );

        expect(container.firstChild).toBeNull();
    });

    it('should render title, message and buttons with btn btn-primary when open', () => {
        const onConfirmar = vi.fn();
        const onCancelar = vi.fn();

        render(
            <ConfirmModal
                abierto={true}
                titulo="Eliminar elemento"
                mensaje="¿Está seguro?"
                onConfirmar={onConfirmar}
                onCancelar={onCancelar}
            />
        );

        expectTextoVisible('Eliminar elemento');
        expectTextoVisible('¿Está seguro?');

        const btnConfirmar = screen.getByRole('button', { name: 'Confirmar' });
        const btnCancelar = screen.getByRole('button', { name: 'Cancelar' });
        expect(btnConfirmar.className).toBe('btn btn-primary');
        expect(btnCancelar.className).toBe('btn btn-primary');

        clickBoton('Confirmar');
        expect(onConfirmar).toHaveBeenCalledTimes(1);

        clickBoton('Cancelar');
        expect(onCancelar).toHaveBeenCalledTimes(1);
    });

    it('should call onCancelar when Escape is pressed', () => {
        const onCancelar = vi.fn();

        render(
            <ConfirmModal
                abierto={true}
                mensaje="¿Está seguro?"
                onConfirmar={vi.fn()}
                onCancelar={onCancelar}
            />
        );

        fireEvent.keyDown(window, { key: 'Escape' });
        expect(onCancelar).toHaveBeenCalledTimes(1);
    });
});
