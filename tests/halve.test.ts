import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const halve = (math as Record<string, unknown>).halve as
  | ((n: number) => number)
  | undefined;

test('halve is exported from src/math.ts', () => {
  expect(typeof halve).toBe('function');
});

test('halve returns the number divided by two', () => {
  expect(halve?.(0)).toBe(0);
  expect(halve?.(8)).toBe(4);
  expect(halve?.(-6)).toBe(-3);
  expect(halve?.(3)).toBe(1.5);
});
