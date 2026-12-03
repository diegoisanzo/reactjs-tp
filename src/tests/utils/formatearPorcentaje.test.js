import { describe, expect, it } from 'vitest';
import { formatearPorcentaje } from '../../utils/formatearPorcentaje';

describe('formatearPorcentaje', () => {
    it.each([
        ['an integer with a space and percent sign', 15, '15 %'],
        ['zero', 0, '0 %'],
        ['100 percent', 100, '100 %'],
        ['decimal percentages', 12.5, '12.5 %'],
        ['negative percentages', -10, '-10 %'],
        ['numeric strings, like the ones coming from a form input', '25', '25 %'],
    ])('should format %s', (_, entrada, esperado) => {
        expect(formatearPorcentaje(entrada)).toBe(esperado);
    });
});
