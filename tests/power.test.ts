import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const power = (math as Record<string, unknown>).power as
  | ((a: number, b: number) => number)
  | undefined;

test('power is exported from src/math.ts', () => {
  expect(typeof power).toBe('function');
});

test('power raises a to the power b', () => {
  expect(power?.(2, 3)).toBe(8);
  expect(power?.(5, 0)).toBe(1);
  expect(power?.(2, -1)).toBe(0.5);
  expect(power?.(-3, 2)).toBe(9);
});
