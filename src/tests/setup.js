import { vi } from 'vitest';

vi.mock('react-toastify', () => ({
    toast: {
        success: vi.fn(),
        info: vi.fn(),
        warning: vi.fn(),
        error: vi.fn(),
    },
    ToastContainer: () => null,
}));
