import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';

vi.mock('react-toastify', () => ({
    toast: {
        success: vi.fn(),
        info: vi.fn(),
        warning: vi.fn(),
        error: vi.fn(),
    },
    ToastContainer: () => null,
}));

beforeEach(() => {
    vi.clearAllMocks();
});

afterEach(() => {
    if (typeof document !== 'undefined') {
        cleanup();
    }
});
