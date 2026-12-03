import { afterEach, vi } from 'vitest';

const activeSpies = [];

afterEach(() => {
    while (activeSpies.length > 0) {
        activeSpies.pop().mockRestore();
    }
});

function silenciarMetodoConsola(metodo) {
    const spy = vi.spyOn(console, metodo).mockImplementation(() => {});
    activeSpies.push(spy);
    return spy;
}

export const silenciarConsoleError = () => silenciarMetodoConsola('error');

export function crearPromesaDiferida() {
    let resolve;
    let reject;
    const promise = new Promise((res, rej) => {
        resolve = res;
        reject = rej;
    });
    return { promise, resolve, reject };
}
