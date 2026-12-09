import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const clamp = (math as Record<string, unknown>).clamp as
  | ((n: number, min: number, max: number) => number)
  | undefined;

test('clamp is exported from src/math.ts', () => {
  expect(typeof clamp).toBe('function');
});

test('clamp returns n when it is within range', () => {
  expect(clamp?.(5, 0, 10)).toBe(5);
  expect(clamp?.(0, 0, 10)).toBe(0);
  expect(clamp?.(10, 0, 10)).toBe(10);
});

test('clamp returns min when n is below range', () => {
  expect(clamp?.(-5, 0, 10)).toBe(0);
});

test('clamp returns max when n is above range', () => {
  expect(clamp?.(15, 0, 10)).toBe(10);
});
