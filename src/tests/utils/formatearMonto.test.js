import {describe, expect, it} from 'vitest';
import {formatearMonto} from '../../utils/formatearMonto';

// Intl separa el signo $ del número con un espacio no separable (U+00A0), no con un espacio común
const NBSP = '\u00A0';
const pesos = (valor) => `$${NBSP}${valor}`;

describe('formatearMonto', () => {
    it.each([
        ['format an integer with the peso sign and two decimals', 99, pesos('99,00')],
        ['format zero', 0, pesos('0,00')],
        ['use a dot as thousands separator (thousands)', 1500, pesos('1.500,00')],
        ['use a dot as thousands separator (millions)', 1234567, pesos('1.234.567,00')],
        ['use a comma as decimal separator', 1234567.5, pesos('1.234.567,50')],
        ['round up to two decimals', 10.006, pesos('10,01')],
        ['round down to two decimals', 10.004, pesos('10,00')],
        ['round across integer boundary', 10.999, pesos('11,00')],
        ['hide floating point errors', 0.1 + 0.2, pesos('0,30')],
        ['put the minus sign before the peso sign for negative amounts', -1500, `-${pesos('1.500,00')}`],
        ['format very large amounts', 1e12, pesos('1.000.000.000.000,00')],
        ['accept numeric strings, like the ones coming from a form input', '250', pesos('250,00')],
        ['fallback to zero for null', null, pesos('0,00')],
        ['fallback to zero for undefined', undefined, pesos('0,00')],
        ['fallback to zero for NaN', Number.NaN, pesos('0,00')],
        ['fallback to zero for non-numeric strings', 'abc', pesos('0,00')],
        ['fallback to zero for empty strings', '   ', pesos('0,00')],
        ['fallback to zero for non-finite numbers', Number.POSITIVE_INFINITY, pesos('0,00')],
    ])('should %s', (_, entrada, esperado) => {
        expect(formatearMonto(entrada)).toBe(esperado);
    });
});
