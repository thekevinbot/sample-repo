import { expect, test } from 'vitest';
import * as math from '../src/math.ts';

const average = (math as Record<string, unknown>).average as
  | ((xs: number[]) => number)
  | undefined;

test('average is exported from src/math.ts', () => {
  expect(typeof average).toBe('function');
});

test('average returns the mean of the numbers', () => {
  expect(average?.([1, 2, 3])).toBe(2);
  expect(average?.([4])).toBe(4);
  expect(average?.([1, 2])).toBe(1.5);
  expect(average?.([-2, 2])).toBe(0);
});

test('average of an empty list is NaN', () => {
  expect(average?.([])).toBeNaN();
});
