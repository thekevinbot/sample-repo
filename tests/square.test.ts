import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const square = (math as Record<string, unknown>).square as
  | ((n: number) => number)
  | undefined;

test('square is exported from src/math.ts', () => {
  expect(typeof square).toBe('function');
});

test('square returns the number times itself', () => {
  expect(square?.(0)).toBe(0);
  expect(square?.(3)).toBe(9);
  expect(square?.(-4)).toBe(16);
  expect(square?.(1.5)).toBe(2.25);
});
