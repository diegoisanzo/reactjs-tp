import { expect } from 'vitest';
import { waitFor } from '@testing-library/react';
import { toast } from 'react-toastify';

async function expectToast(tipo, mensaje) {
    await waitFor(() => {
        expect(toast[tipo]).toHaveBeenCalledWith(mensaje);
    });
}

export const expectToastSuccess = (mensaje) => expectToast('success', mensaje);
export const expectToastInfo = (mensaje) => expectToast('info', mensaje);
export const expectToastWarning = (mensaje) => expectToast('warning', mensaje);
export const expectToastError = (mensaje) => expectToast('error', mensaje);
