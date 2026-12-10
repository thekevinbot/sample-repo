import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const cube = (math as Record<string, unknown>).cube as
  | ((n: number) => number)
  | undefined;

test('cube is exported from src/math.ts', () => {
  expect(typeof cube).toBe('function');
});

test('cube returns the number cubed', () => {
  expect(cube?.(0)).toBe(0);
  expect(cube?.(3)).toBe(27);
  expect(cube?.(-2)).toBe(-8);
  expect(cube?.(1.5)).toBe(3.375);
});
