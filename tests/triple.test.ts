import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const triple = (math as Record<string, unknown>).triple as
  | ((n: number) => number)
  | undefined;

test('triple is exported from src/math.ts', () => {
  expect(typeof triple).toBe('function');
});

test('triple returns the number times three', () => {
  expect(triple?.(0)).toBe(0);
  expect(triple?.(4)).toBe(12);
  expect(triple?.(-3)).toBe(-9);
  expect(triple?.(1.5)).toBe(4.5);
});
