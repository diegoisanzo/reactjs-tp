import { describe, expect, it } from 'vitest';
import { formatearPorcentaje } from '../../utils/formatearPorcentaje';

describe('formatearPorcentaje', () => {
    it('should format an integer with a space and percent sign', () => {
        expect(formatearPorcentaje(15)).toBe('15 %');
    });

    it('should format zero', () => {
        expect(formatearPorcentaje(0)).toBe('0 %');
    });

    it('should format 100 percent', () => {
        expect(formatearPorcentaje(100)).toBe('100 %');
    });

    it('should format decimal percentages', () => {
        expect(formatearPorcentaje(12.5)).toBe('12.5 %');
    });

    it('should format negative percentages', () => {
        expect(formatearPorcentaje(-10)).toBe('-10 %');
    });

    it('should accept numeric strings, like the ones coming from a form input', () => {
        expect(formatearPorcentaje('25')).toBe('25 %');
    });
});
