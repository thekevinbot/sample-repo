import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const double = (math as Record<string, unknown>).double as
  | ((n: number) => number)
  | undefined;

test('double is exported from src/math.ts', () => {
  expect(typeof double).toBe('function');
});

test('double returns the number times two', () => {
  expect(double?.(0)).toBe(0);
  expect(double?.(4)).toBe(8);
  expect(double?.(-3)).toBe(-6);
  expect(double?.(1.5)).toBe(3);
});
