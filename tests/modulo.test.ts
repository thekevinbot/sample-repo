import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const modulo = (math as Record<string, unknown>).modulo as
  | ((a: number, b: number) => number)
  | undefined;

test('modulo is exported from src/math.ts', () => {
  expect(typeof modulo).toBe('function');
});

test('modulo returns the remainder of a divided by b', () => {
  expect(modulo?.(7, 3)).toBe(1);
  expect(modulo?.(6, 3)).toBe(0);
  expect(modulo?.(2, 5)).toBe(2);
});

test('modulo keeps the sign of a, like the % operator', () => {
  expect(modulo?.(-7, 3)).toBe(-1);
  expect(modulo?.(7, -3)).toBe(1);
});
