import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

test('isOdd is exported from src/math.ts', () => {
  expect(typeof (math as Record<string, unknown>).isOdd).toBe('function');
});

test('isOdd returns true for odd numbers', () => {
  const isOdd = (math as Record<string, unknown>).isOdd as ((n: number) => boolean) | undefined;
  expect(isOdd?.(3)).toBe(true);
  expect(isOdd?.(-1)).toBe(true);
});

test('isOdd returns false for even numbers', () => {
  const isOdd = (math as Record<string, unknown>).isOdd as ((n: number) => boolean) | undefined;
  expect(isOdd?.(4)).toBe(false);
  expect(isOdd?.(0)).toBe(false);
  expect(isOdd?.(-2)).toBe(false);
});
