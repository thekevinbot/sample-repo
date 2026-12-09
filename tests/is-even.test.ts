import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

test('isEven is exported from src/math.ts', () => {
  expect(typeof math.isEven).toBe('function');
});

test('isEven returns true for even numbers', () => {
  expect(math.isEven?.(4)).toBe(true);
  expect(math.isEven?.(0)).toBe(true);
  expect(math.isEven?.(-2)).toBe(true);
});

test('isEven returns false for odd numbers', () => {
  expect(math.isEven?.(3)).toBe(false);
  expect(math.isEven?.(-1)).toBe(false);
});
